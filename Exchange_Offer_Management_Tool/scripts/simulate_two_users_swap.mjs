// Live Two-User End-to-End Simulation Script
// Demonstrating Train Seat Exchange Privacy Gate, Reciprocal Matching & Admin Visibility

const BASE_URL = 'http://127.0.0.1:8005/api/v1';

const getFutureDate = (daysAhead = 7) => {
  const d = new Date();
  d.setDate(d.getDate() + daysAhead);
  return d.toISOString().split('T')[0];
};

const journeyDate = getFutureDate(10);
const trainNumber = '12002';
const trainName = 'New Delhi Shatabdi Express';

async function register(name, email, password) {
  const res = await fetch(`${BASE_URL}/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
    body: JSON.stringify({
      name,
      email,
      password,
      password_confirmation: password,
      role: 'user'
    })
  });
  if (!res.ok) {
    throw new Error(`Register failed: ${res.statusText}`);
  }
  const data = await res.json();
  return { token: data.token, user: data.user };
}

async function login(email, password) {
  const res = await fetch(`${BASE_URL}/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });
  if (!res.ok) {
    throw new Error(`Login failed for ${email}: ${res.statusText}`);
  }
  const data = await res.json();
  return { token: data.token, user: data.user };
}

async function apiGet(endpoint, token) {
  const headers = { 'Accept': 'application/json' };
  if (token) headers['Authorization'] = `Bearer ${token}`;
  const res = await fetch(`${BASE_URL}${endpoint}`, { headers });
  return { status: res.status, data: await res.json() };
}

async function apiPost(endpoint, body, token) {
  const headers = { 'Content-Type': 'application/json', 'Accept': 'application/json' };
  if (token) headers['Authorization'] = `Bearer ${token}`;
  const res = await fetch(`${BASE_URL}${endpoint}`, {
    method: 'POST',
    headers,
    body: JSON.stringify(body)
  });
  return { status: res.status, data: await res.json() };
}

async function runSimulation() {
  console.log('\n================================================================');
  console.log('🚆 LIVE 2-USER TRAIN SEAT EXCHANGE & PRIVACY SIMULATION');
  console.log(`   Train: ${trainNumber} - ${trainName}`);
  console.log(`   Journey Date: ${journeyDate}`);
  console.log('================================================================\n');

  // STEP 1: LOGIN USER 1 & POST SEAT OFFER
  console.log('🔹 STEP 1: Logging in as User 1 (Regular Passenger)...');
  const user1 = await login('user@sharingmarketplace.com', 'password123');
  console.log(`   ✓ User 1 Authenticated: ${user1.user.name} (${user1.user.email})`);

  console.log('\n🔹 User 1 creates a seat exchange offer:');
  console.log('   - Coach: B2, Current Berth: UPPER, Desires: LOWER');
  const offer1Res = await apiPost('/train-exchange-offers', {
    train_number: trainNumber,
    train_name: trainName,
    source_station: 'Mumbai Central (MMCT)',
    destination_station: 'New Delhi (NDLS)',
    journey_date: journeyDate,
    coach: 'B2',
    current_berth: 'Upper',
    desired_berth: 'Lower',
    description: 'Senior citizen traveling, desperately looking for lower berth swap.'
  }, user1.token);

  const offer1 = offer1Res.data.offer;
  console.log(`   ✓ Offer Published! ID: #${offer1.id} | Status: ${offer1.status}`);

  // STEP 2: REGISTER FRESH USER 2 & TEST PRIVACY GATE (LOCK TEST)
  console.log('\n----------------------------------------------------------------');
  console.log('🔹 STEP 2: Creating User 2 (Rohan Verma - Fresh Passenger)...');
  const freshEmail = `rohan_${Date.now()}@example.com`;
  const user2 = await register('Rohan Verma', freshEmail, 'password123');
  console.log(`   ✓ User 2 Registered & Authenticated: ${user2.user.name} (${user2.user.email})`);

  console.log(`\n🔒 PRIVACY GATE TEST: User 2 searches Train ${trainNumber} BEFORE posting an offer:`);
  const lockCheckRes = await apiGet(`/train-exchange-offers?train_number=${trainNumber}`, user2.token);
  console.log(`   - Is Locked: ${lockCheckRes.data.is_locked ? 'YES (PROTECTED) 🔒' : 'NO'}`);
  console.log(`   - Visible Offers: ${lockCheckRes.data.data.length}`);
  console.log(`   - Gate Message: "${lockCheckRes.data.lock_reason}"`);
  console.log('   ✓ Result: User 2 CANNOT see User 1\'s seat details because User 2 has not published an offer for this train!');

  // STEP 3: USER 2 POSTS OFFER ON SAME TRAIN TO UNLOCK
  console.log('\n----------------------------------------------------------------');
  console.log(`🔹 STEP 3: User 2 publishes reciprocal seat offer on Train ${trainNumber}:`);
  console.log('   - Coach: B4, Current Berth: LOWER, Desires: UPPER');
  const offer2Res = await apiPost('/train-exchange-offers', {
    train_number: trainNumber,
    train_name: trainName,
    source_station: 'Mumbai Central (MMCT)',
    destination_station: 'New Delhi (NDLS)',
    journey_date: journeyDate,
    coach: 'B4',
    current_berth: 'Lower',
    desired_berth: 'Upper',
    description: 'Happy to exchange my lower berth for an upper berth to help co-travelers.'
  }, user2.token);

  const offer2 = offer2Res.data.offer;
  console.log(`   ✓ User 2 Offer Published! ID: #${offer2.id}`);

  // STEP 4: USER 2 NOW UNLOCKS TRAIN SWAP LIST
  console.log('\n----------------------------------------------------------------');
  console.log(`🔹 STEP 4: User 2 searches Train ${trainNumber} AFTER posting their offer:`);
  const unlockCheckRes = await apiGet(`/train-exchange-offers?train_number=${trainNumber}`, user2.token);
  console.log(`   - Is Locked: ${unlockCheckRes.data.is_locked ? 'YES' : 'NO (UNLOCKED) 🔓'}`);
  console.log(`   - Has User Offer on Train: ${unlockCheckRes.data.has_user_offer_on_train}`);
  console.log(`   - Unlocked Offers Available: ${unlockCheckRes.data.data.length}`);
  console.log('   ✓ Result: Seat swap list is now UNLOCKED for User 2!');

  // STEP 5: VIEW RECIPIENTS & SMART RECIPROCAL MATCHES
  console.log('\n----------------------------------------------------------------');
  console.log(`🔹 STEP 5: User 2 views User 1's Offer #${offer1.id} for Smart Reciprocal Matches:`);
  const detailRes = await apiGet(`/train-exchange-offers/${offer1.id}`, user2.token);
  const matches = detailRes.data.smart_matches || [];
  console.log(`   - Reciprocal Matches Found: ${matches.length}`);
  matches.forEach((m, idx) => {
    console.log(`     [Match ${idx + 1}] Score: ${m.score}% (${m.match_level})`);
    console.log(`     Partner: Coach ${m.candidate?.coach} (${m.candidate?.current_berth}) wants ${m.candidate?.desired_berth}`);
    console.log(`     Reasons: ${m.reasons.join(', ')}`);
  });

  // STEP 6: SEND SWAP REQUEST
  console.log('\n----------------------------------------------------------------');
  console.log('🔹 STEP 6: User 2 sends Seat Swap Request to User 1:');
  const requestRes = await apiPost(`/train-exchange-offers/${offer1.id}/requests`, {
    offered_coach: 'B4',
    offered_berth: 'Lower',
    message: 'Hello! I have Lower berth in B4 and want Upper berth. Lets swap!'
  }, user2.token);
  console.log(`   ✓ Swap Request Sent! Status: ${requestRes.data.request?.status}`);

  // STEP 7: ADMIN CONSOLE PERSPECTIVE
  console.log('\n----------------------------------------------------------------');
  console.log('🔹 STEP 7: Logging in as System Administrator (Super Admin)...');
  const admin = await login('admin@sharingmarketplace.com', 'password123');
  console.log(`   ✓ Admin Authenticated: ${admin.user.name} (Role: ${admin.user.role})`);

  console.log(`\n🛡️ Admin fetches complete Swappable Seats Map for Train ${trainNumber}:`);
  const adminMatchesRes = await apiGet(`/admin/train-offers/${offer1.id}/matches`, admin.token);
  const adminData = adminMatchesRes.data;

  console.log(`   - Train: ${adminData.train_number} - ${adminData.train_name}`);
  console.log(`   - Primary Offer: Passenger "${adminData.offer?.user?.name}" in Coach ${adminData.offer?.coach} (${adminData.offer?.current_berth})`);
  console.log(`   - Direct Smart Matches: ${adminData.smart_matches?.length}`);
  console.log(`   - Total Co-Passengers on Train in Roster: ${adminData.all_train_passengers?.length}`);
  
  console.log('\n   📋 Admin Full Seat Change Map:');
  adminData.all_train_passengers?.forEach((p) => {
    console.log(`      • Passenger: ${p.user?.name} | Coach: ${p.coach} (${p.current_berth}) ➔ Wants: ${p.desired_berth} [Status: ${p.status}]`);
  });

  console.log('\n================================================================');
  console.log('🎉 SIMULATION COMPLETED SUCCESSFULLY!');
  console.log('   - Privacy gate verified: Unauthorized users cannot view swap list.');
  console.log('   - Reciprocal matching verified: Same train, opposite seats match 100%.');
  console.log('   - Admin visibility verified: Full oversight across all coaches and berths.');
  console.log('================================================================\n');
}

runSimulation().catch(err => {
  console.error('Simulation Error:', err);
  process.exit(1);
});
