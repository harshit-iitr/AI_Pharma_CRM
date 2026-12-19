<?php

namespace App\Http\Controllers\Cms;

use App\Http\Controllers\Controller;

use Illuminate\Http\Request;
use App\Models\Cms\PharmaZone;
use App\Models\Cms\PharmaRegion;
use App\Models\Cms\PharmaArea;
use App\Models\Cms\PharmaTerritory;
use App\Models\Cms\PharmaDoctor;
use App\Models\Cms\PharmaChemist;
use App\Models\Cms\PharmaPerson;
use App\Models\Cms\PharmaSpeciality;
use App\Models\Cms\PharmaProduct;
use App\Models\Cms\PharmaDivision;
use App\Models\Cms\PharmaProductCategory;
use App\Models\Cms\PharmaUserProfile;
use App\Models\Cms\User;

class PharmaController extends Controller
{
    // ── Territory Hierarchy ──────────────────────────────────────────────────────
    public function zones() {
        $zones = PharmaZone::where('is_active', true)->with('regions')->get();
        return response()->json($zones);
    }

    public function storeZone(Request $r) {
        $r->validate(['name' => 'required|string']);
        $zone = PharmaZone::create(array_merge($r->only(['name','code','description']), ['company_id' => $r->user()->company_id]));
        return response()->json($zone, 201);
    }

    public function updateZone(Request $r, $id) {
        $zone = PharmaZone::findOrFail($id);
        $zone->update($r->only(['name','code','description','is_active']));
        return response()->json($zone);
    }

    public function destroyZone($id) {
        PharmaZone::findOrFail($id)->delete();
        return response()->json(['message' => 'Zone deleted']);
    }

    public function regions() {
        return response()->json(PharmaRegion::with(['zone','rm','areas'])->get());
    }

    public function storeRegion(Request $r) {
        $r->validate(['name' => 'required|string', 'zone_id' => 'required|integer']);
        $region = PharmaRegion::create(array_merge($r->only(['name','code','zone_id','rm_user_id']), ['company_id' => $r->user()->company_id]));
        return response()->json($region->load(['zone','rm']), 201);
    }

    public function updateRegion(Request $r, $id) {
        $region = PharmaRegion::findOrFail($id);
        $region->update($r->only(['name','code','zone_id','rm_user_id','is_active']));
        return response()->json($region);
    }

    public function destroyRegion($id) {
        PharmaRegion::findOrFail($id)->delete();
        return response()->json(['message' => 'Region deleted']);
    }

    public function areas() {
        return response()->json(PharmaArea::with(['region','asm','territories'])->get());
    }

    public function storeArea(Request $r) {
        $r->validate(['name' => 'required|string', 'region_id' => 'required|integer']);
        $area = PharmaArea::create(array_merge($r->only(['name','code','region_id','asm_user_id']), ['company_id' => $r->user()->company_id]));
        return response()->json($area->load(['region','asm']), 201);
    }

    public function updateArea(Request $r, $id) {
        $area = PharmaArea::findOrFail($id);
        $area->update($r->only(['name','code','region_id','asm_user_id','is_active']));
        return response()->json($area);
    }

    public function destroyArea($id) {
        PharmaArea::findOrFail($id)->delete();
        return response()->json(['message' => 'Area deleted']);
    }

    public function territories() {
        return response()->json(PharmaTerritory::with(['area','mr'])->get());
    }

    public function storeTerritory(Request $r) {
        $r->validate(['name' => 'required|string', 'area_id' => 'required|integer']);
        $t = PharmaTerritory::create(array_merge($r->only(['name','code','area_id','mr_user_id','description']), ['company_id' => $r->user()->company_id]));
        return response()->json($t->load(['area','mr']), 201);
    }

    public function updateTerritory(Request $r, $id) {
        $t = PharmaTerritory::findOrFail($id);
        $t->update($r->only(['name','code','area_id','mr_user_id','description','is_active']));
        return response()->json($t);
    }

    public function destroyTerritory($id) {
        PharmaTerritory::findOrFail($id)->delete();
        return response()->json(['message' => 'Territory deleted']);
    }

    // ── Unified People Master (doctor, chemist, mr, rm, am, md, ceo, other) ────
    public function people(Request $r) {
        $q = PharmaPerson::with(['territory', 'speciality'])
            ->when($r->user()?->company_id, fn($q, $cid) => $q->where('company_id', $cid))
            ->when($r->type, fn($q, $v) => $q->where('type', strtolower($v)))
            ->when($r->territory_id, fn($q, $v) => $q->where('territory_id', $v))
            ->when($r->category, fn($q, $v) => $q->where('category', $v))
            ->when($r->city, fn($q, $v) => $q->where('city', 'like', "%$v%"))
            ->when($r->search, function($q, $v) {
                $q->where(function($sub) use ($v) {
                    $sub->where('name', 'like', "%$v%")
                        ->orWhere('phone', 'like', "%$v%")
                        ->orWhere('place', 'like', "%$v%")
                        ->orWhere('city', 'like', "%$v%");
                });
            })
            ->latest();
        return response()->json($q->get());
    }

    public function storePerson(Request $r) {
        $r->validate([
            'name' => 'required|string|max:255',
            'type' => 'nullable|string|in:doctor,chemist,mr,rm,am,md,ceo,other',
        ]);
        $data = $r->all();
        $data['type'] = strtolower($data['type'] ?? 'doctor');
        $data['company_id'] = $r->user()?->company_id;
        $person = PharmaPerson::create($data);
        return response()->json($person->load(['territory', 'speciality']), 201);
    }

    public function updatePerson(Request $r, $id) {
        $person = PharmaPerson::when($r->user()?->company_id, fn($q, $cid) => $q->where('company_id', $cid))
            ->findOrFail($id);
        $person->update($r->all());
        return response()->json($person->load(['territory', 'speciality']));
    }

    public function destroyPerson(Request $r, $id) {
        $person = PharmaPerson::when($r->user()?->company_id, fn($q, $cid) => $q->where('company_id', $cid))
            ->findOrFail($id);
        $person->delete();
        return response()->json(['message' => 'Person deleted']);
    }

    // ── Doctors ──────────────────────────────────────────────────────────────────
    public function doctors(Request $r) {
        $q = PharmaDoctor::with(['territory','speciality'])
            ->when($r->territory_id, fn($q, $v) => $q->where('territory_id', $v))
            ->when($r->category, fn($q, $v) => $q->where('category', $v))
            ->when($r->search, fn($q, $v) => $q->where('name','like',"%$v%"))
            ->latest();
        return response()->json($q->get());
    }

    public function storeDoctor(Request $r) {
        $r->validate(['name' => 'required|string', 'territory_id' => 'required|integer']);
        $doc = PharmaDoctor::create(array_merge($r->all(), ['company_id' => $r->user()->company_id]));
        return response()->json($doc->load(['territory','speciality']), 201);
    }

    public function updateDoctor(Request $r, $id) {
        $doc = PharmaDoctor::findOrFail($id);
        $doc->update($r->all());
        return response()->json($doc);
    }

    public function destroyDoctor($id) {
        PharmaDoctor::findOrFail($id)->delete();
        return response()->json(['message' => 'Doctor deleted']);
    }

    // ── Chemists ─────────────────────────────────────────────────────────────────
    public function chemists(Request $r) {
        $q = PharmaChemist::with(['territory'])
            ->when($r->territory_id, fn($q, $v) => $q->where('territory_id', $v))
            ->when($r->type, fn($q, $v) => $q->where('sub_type', $v))
            ->when($r->search, fn($q, $v) => $q->where('name','like',"%$v%"))
            ->latest();
        return response()->json($q->get());
    }

    public function storeChemist(Request $r) {
        $r->validate(['name' => 'required|string', 'territory_id' => 'required|integer']);
        $chem = PharmaChemist::create(array_merge($r->all(), ['company_id' => $r->user()->company_id]));
        return response()->json($chem->load('territory'), 201);
    }

    public function updateChemist(Request $r, $id) {
        $chem = PharmaChemist::findOrFail($id);
        $chem->update($r->all());
        return response()->json($chem);
    }

    public function destroyChemist($id) {
        PharmaChemist::findOrFail($id)->delete();
        return response()->json(['message' => 'Chemist deleted']);
    }

    // ── Products ─────────────────────────────────────────────────────────────────
    public function products(Request $r) {
        return response()->json(PharmaProduct::with(['division','category'])
            ->when($r->division_id, fn($q, $v) => $q->where('division_id', $v))
            ->when($r->search, fn($q, $v) => $q->where('name','like',"%$v%"))
            ->get());
    }

    public function storeProduct(Request $r) {
        $r->validate(['name' => 'required|string']);
        $prod = PharmaProduct::create(array_merge($r->all(), ['company_id' => $r->user()->company_id]));
        return response()->json($prod->load(['division','category']), 201);
    }

    public function updateProduct(Request $r, $id) {
        $prod = PharmaProduct::findOrFail($id);
        $prod->update($r->all());
        return response()->json($prod);
    }

    public function destroyProduct($id) {
        PharmaProduct::findOrFail($id)->delete();
        return response()->json(['message' => 'Product deleted']);
    }

    public function divisions() { return response()->json(PharmaDivision::all()); }
    public function storeDivision(Request $r) {
        $d = PharmaDivision::create(array_merge($r->only(['name','code']), ['company_id' => $r->user()->company_id]));
        return response()->json($d, 201);
    }

    public function specialities() { return response()->json(PharmaSpeciality::all()); }
    public function storeSpeciality(Request $r) {
        return response()->json(PharmaSpeciality::create($r->only(['name','code'])), 201);
    }

    public function productCategories() { return response()->json(PharmaProductCategory::all()); }
    public function storeProductCategory(Request $r) {
        return response()->json(PharmaProductCategory::create($r->only(['name','code','segment'])), 201);
    }

    // ── User Pharma Profiles ─────────────────────────────────────────────────────
    public function userProfiles() {
        return response()->json(PharmaUserProfile::with(['user','territory','area','region','zone'])->get());
    }

    public function myProfile(Request $r) {
        $profile = PharmaUserProfile::with(['user','territory','area','region','zone'])
            ->where('user_id', $r->user()->id)
            ->first();
        return response()->json($profile);
    }

    public function storeOrUpdateUserProfile(Request $r) {
        $profile = PharmaUserProfile::updateOrCreate(
            ['user_id' => $r->user()->id],
            $r->only(['pharma_role','territory_id','area_id','region_id','zone_id','employee_code','joining_date','hq_city','monthly_allowance'])
        );
        return response()->json($profile->load(['territory','area','region','zone']));
    }

    public function updateUserProfileById(Request $r, $userId) {
        $profile = PharmaUserProfile::updateOrCreate(
            ['user_id' => $userId],
            $r->only(['pharma_role','territory_id','area_id','region_id','zone_id','employee_code','joining_date','hq_city','monthly_allowance'])
        );
        return response()->json($profile);
    }

    // ── Hierarchy Summary ─────────────────────────────────────────────────────────
    public function hierarchySummary() {
        return response()->json([
            'zones' => PharmaZone::withCount('regions')->get(),
            'regions' => PharmaRegion::withCount('areas')->with('rm:id,name')->get(),
            'areas' => PharmaArea::withCount('territories')->with('asm:id,name')->get(),
            'territories' => PharmaTerritory::withCount(['doctors','chemists'])->with('mr:id,name')->get(),
        ]);
    }
}
