import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { MeshSurfaceSampler } from "three/examples/jsm/math/MeshSurfaceSampler.js";

const VERTEX_SHADER = `
  uniform float uTime;
  uniform float uScrollDisintegrate;
  uniform vec2 uMouseNDC;
  uniform float uMouseVel;
  uniform float uHover;
  uniform float uAspect;

  attribute vec3 aNormal;
  attribute vec3 aRandom;
  attribute float aHalf;
  attribute float aIsDust;

  varying float vHalf;
  varying float vAlpha;
  varying float vFresnel;
  varying float vIsDust;
  varying float vSeam;

  vec3 curlField(vec3 p) {
    float t = uTime * 0.5;
    vec3 n1 = sin(p.yzx * 2.2 + t + aRandom * 6.2831);
    vec3 n2 = cos(p.zxy * 2.8 - t * 0.85 + aRandom.yzx * 4.1);
    return cross(n1, n2);
  }

  void main() {
    vHalf = aHalf;
    vIsDust = aIsDust;

    vec3 pos = position;
    vec3 norm = normalize(aNormal);

    // Subtle breathing motion on assembled capsule
    if (aIsDust < 0.5) {
      float breath = sin(uTime * 1.3 + aRandom.y * 3.14159) * 0.012;
      pos += norm * breath;
    } else {
      // Ambient dust gentle drift + parallax tied to uMouseNDC
      pos += vec3(
        sin(uTime * 0.28 + aRandom.x * 6.28) * 0.22 - uMouseNDC.x * (0.22 + aRandom.z * 0.26),
        cos(uTime * 0.24 + aRandom.y * 6.28) * 0.22 - uMouseNDC.y * (0.22 + aRandom.z * 0.26),
        sin(uTime * 0.20 + aRandom.z * 6.28) * 0.18
      );
    }

    // Metallic seam band at y == 0
    vSeam = (aIsDust < 0.5) ? smoothstep(0.055, 0.0, abs(position.y)) : 0.0;

    // Project rotated particle into clip/NDC space for accurate cursor distance
    vec4 baseMv = modelViewMatrix * vec4(pos, 1.0);
    vec4 baseClip = projectionMatrix * baseMv;
    vec2 ndc = baseClip.xy / max(baseClip.w, 0.001);

    vec2 diff = (ndc - uMouseNDC) * vec2(uAspect, 1.0);
    float dist = length(diff);

    // Magnetic repulsion + slight disintegration within 0.38 NDC radius
    float prox = smoothstep(0.38, 0.0, dist);
    vec2 rad2D = dist > 0.0001 ? normalize(diff) : vec2(1.0, 0.0);

    vec3 curl = curlField(pos * 1.5);
    float scrollLocal = clamp((uScrollDisintegrate - aRandom.x * 0.35) / 0.65, 0.0, 1.0);

    if (aIsDust < 0.5) {
      // Peak displacement ~0.45 - 0.75 world units on cursor proximity
      float hoverEnergy = clamp(uHover * 0.75 + min(uMouseVel, 1.4) * 0.35, 0.0, 1.15);
      float amp = prox * (0.45 + hoverEnergy * 0.28);

      vec3 cursorPush = vec3(rad2D.x, rad2D.y, 0.22) * (amp * 0.72)
                      + norm * (amp * 0.35)
                      + curl * (amp * 0.42);

      // Gentle hover breathe/scatter even slightly outside core radius
      vec3 hoverBreathe = norm * (uHover * 0.065 * (0.4 + aRandom.y));

      float splitY = (aHalf > 0.5 ? 1.0 : -1.0) * (uHover * 0.08 + scrollLocal * 0.45);
      pos.y += splitY;
      pos += cursorPush + hoverBreathe + (norm * 1.85 + curl * 0.95) * pow(scrollLocal, 1.4);
    } else {
      // Dust gently parts near cursor and scatters on scroll
      pos += vec3(rad2D.x, rad2D.y, 0.0) * (prox * uHover * 0.35)
           + curl * (scrollLocal * 0.5);
    }

    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPos;

    // Fresnel rim lighting in view space
    vec3 viewNormal = normalize(normalMatrix * norm);
    vec3 viewDir = normalize(-mvPos.xyz);
    vFresnel = pow(1.0 - abs(dot(viewNormal, viewDir)), 2.2);

    float depthScale = 5.4 / max(-mvPos.z, 1.0);
    if (aIsDust > 0.5) {
      // Clearly visible ambient dust: 2.0px - 5.5px
      float dustSize = mix(2.0, 5.5, aRandom.x);
      gl_PointSize = clamp(dustSize * (0.85 + 0.25 * depthScale), 2.0, 5.5);
      vAlpha = mix(0.35, 0.65, aRandom.z) * (1.0 - scrollLocal * 0.85);
    } else {
      float baseSize = mix(1.05, 2.85, aRandom.x);
      gl_PointSize = clamp(baseSize * depthScale * (1.0 + prox * uHover * 0.25), 1.0, 5.0);
      float coreAlpha = 0.24 + 0.76 * vFresnel + vSeam * 0.45;
      vAlpha = clamp(coreAlpha * (1.0 - prox * uHover * 0.35) * (1.0 - scrollLocal * 0.92), 0.04, 0.96);
    }
  }
`;

const FRAGMENT_SHADER = `
  varying float vHalf;
  varying float vAlpha;
  varying float vFresnel;
  varying float vIsDust;
  varying float vSeam;

  void main() {
    float d = length(gl_PointCoord - vec2(0.5));
    float circle = smoothstep(0.5, 0.05, d);
    if (circle <= 0.005) discard;

    vec3 titanium = vec3(0.957, 0.957, 0.961);
    vec3 emerald  = vec3(0.063, 0.725, 0.506);
    vec3 seamSilver = vec3(0.84, 0.88, 0.90);

    vec3 baseColor = vHalf > 0.5 ? emerald : titanium;
    baseColor = mix(baseColor, seamSilver, vSeam * 0.85);

    vec3 color = mix(baseColor * 0.85, baseColor * 1.25, vFresnel);

    if (vIsDust > 0.5) {
      color = vHalf > 0.5 ? emerald * 1.05 : titanium * 0.9;
    }

    gl_FragColor = vec4(color, vAlpha * circle);
  }
`;

function CapsuleScene({ scrollProgress, mouseTargetRef, insideHeroRef, onRevealProgress }) {
  const pointsRef = useRef();
  const lerpedMouse = useRef(new THREE.Vector2(0, 0));
  const prevLerpedMouse = useRef(new THREE.Vector2(0, 0));
  const velSmooth = useRef(0);
  const hoverSmooth = useRef(0);
  const scrollSmooth = useRef(0);
  const idleTimer = useRef(0);
  const lastReported = useRef(-1);

  const { geometry, uniforms } = useMemo(() => {
    const CAPSULE_COUNT = 45000;
    const DUST_COUNT = 3500;
    const TOTAL = CAPSULE_COUNT + DUST_COUNT;

    const capsuleGeo = new THREE.CapsuleGeometry(0.76, 1.38, 32, 64);
    const capsuleMesh = new THREE.Mesh(capsuleGeo);
    const sampler = new MeshSurfaceSampler(capsuleMesh).build();

    const positions = new Float32Array(TOTAL * 3);
    const normals = new Float32Array(TOTAL * 3);
    const randoms = new Float32Array(TOTAL * 3);
    const halves = new Float32Array(TOTAL);
    const isDust = new Float32Array(TOTAL);

    const tempPos = new THREE.Vector3();
    const tempNorm = new THREE.Vector3();

    for (let i = 0; i < CAPSULE_COUNT; i++) {
      sampler.sample(tempPos, tempNorm);

      positions[i * 3] = tempPos.x;
      positions[i * 3 + 1] = tempPos.y;
      positions[i * 3 + 2] = tempPos.z;

      normals[i * 3] = tempNorm.x;
      normals[i * 3 + 1] = tempNorm.y;
      normals[i * 3 + 2] = tempNorm.z;

      randoms[i * 3] = Math.random();
      randoms[i * 3 + 1] = Math.random();
      randoms[i * 3 + 2] = Math.random();

      halves[i] = tempPos.y >= 0 ? 1.0 : 0.0;
      isDust[i] = 0.0;
    }

    // 3,500 ambient dust particles across surrounding space
    for (let j = 0; j < DUST_COUNT; j++) {
      const idx = CAPSULE_COUNT + j;
      const x = (Math.random() - 0.5) * 8.2;
      const y = (Math.random() - 0.5) * 5.2;
      const z = (Math.random() - 0.5) * 4.0;

      positions[idx * 3] = x;
      positions[idx * 3 + 1] = y;
      positions[idx * 3 + 2] = z;

      normals[idx * 3] = x;
      normals[idx * 3 + 1] = y;
      normals[idx * 3 + 2] = z;

      randoms[idx * 3] = Math.random();
      randoms[idx * 3 + 1] = Math.random();
      randoms[idx * 3 + 2] = Math.random();

      halves[idx] = Math.random() > 0.62 ? 1.0 : 0.0;
      isDust[idx] = 1.0;
    }

    capsuleGeo.dispose();

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("aNormal", new THREE.BufferAttribute(normals, 3));
    geo.setAttribute("aRandom", new THREE.BufferAttribute(randoms, 3));
    geo.setAttribute("aHalf", new THREE.BufferAttribute(halves, 1));
    geo.setAttribute("aIsDust", new THREE.BufferAttribute(isDust, 1));

    const uni = {
      uTime: { value: 0 },
      uScrollDisintegrate: { value: 0 },
      uMouseNDC: { value: new THREE.Vector2(0, 0) },
      uMouseVel: { value: 0 },
      uHover: { value: 0 },
      uAspect: { value: 16 / 9 },
    };

    return { geometry: geo, uniforms: uni };
  }, []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    uniforms.uTime.value += dt;
    uniforms.uAspect.value = state.size.width / Math.max(state.size.height, 1);

    // Lerp mouse NDC smoothly every frame
    prevLerpedMouse.current.copy(lerpedMouse.current);
    lerpedMouse.current.lerp(mouseTargetRef.current, Math.min(1, dt * 12.0));
    uniforms.uMouseNDC.value.copy(lerpedMouse.current);

    const frameSpeed = lerpedMouse.current.distanceTo(prevLerpedMouse.current) / Math.max(dt, 0.001);
    velSmooth.current += (frameSpeed - velSmooth.current) * Math.min(1, dt * 8.0);
    uniforms.uMouseVel.value = velSmooth.current;

    if (frameSpeed > 0.08 && insideHeroRef.current) {
      idleTimer.current = 0;
    } else {
      idleTimer.current += dt;
    }

    // Spring-damped uHover: rises quickly on hover, holds for ~9s before gently decaying
    const hoverTarget = insideHeroRef.current && idleTimer.current < 9.0 ? 1.0 : 0.0;
    const rate = hoverTarget > hoverSmooth.current ? 5.0 : 0.9;
    hoverSmooth.current += (hoverTarget - hoverSmooth.current) * Math.min(1, dt * rate);
    uniforms.uHover.value = hoverSmooth.current;

    scrollSmooth.current += (scrollProgress - scrollSmooth.current) * Math.min(1, dt * 5.0);
    uniforms.uScrollDisintegrate.value = scrollSmooth.current;

    if (pointsRef.current) {
      pointsRef.current.rotation.y += dt * 0.18;
      pointsRef.current.rotation.z = -0.52;
    }

    const combinedReveal = Math.min(1, Math.max(hoverSmooth.current, scrollSmooth.current));
    if (Math.abs(combinedReveal - lastReported.current) > 0.01) {
      lastReported.current = combinedReveal;
      onRevealProgress?.(combinedReveal);
    }
  });

  return (
    <points ref={pointsRef} geometry={geometry}>
      <shaderMaterial
        vertexShader={VERTEX_SHADER}
        fragmentShader={FRAGMENT_SHADER}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function ParticleCapsule({ scrollProgress = 0, onRevealProgress }) {
  const containerRef = useRef(null);
  const mouseTargetRef = useRef(new THREE.Vector2(0, 0));
  const insideHeroRef = useRef(false);

  useEffect(() => {
    const onPointerMove = (e) => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const inside =
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom;

      insideHeroRef.current = inside;
      if (!inside) return;

      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      mouseTargetRef.current.set(nx, ny);
    };

    const onPointerLeave = () => {
      insideHeroRef.current = false;
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave);
    document.addEventListener("mouseleave", onPointerLeave);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("mouseleave", onPointerLeave);
    };
  }, []);

  return (
    <div ref={containerRef} className="absolute inset-0 w-full h-full cursor-default">
      <Canvas
        camera={{ position: [0, 0, 5.5], fov: 40 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <CapsuleScene
          scrollProgress={scrollProgress}
          mouseTargetRef={mouseTargetRef}
          insideHeroRef={insideHeroRef}
          onRevealProgress={onRevealProgress}
        />
      </Canvas>
    </div>
  );
}

export default ParticleCapsule;
