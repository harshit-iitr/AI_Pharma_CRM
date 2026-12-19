import React, { useState, useEffect, useRef } from 'react';
import { 
  Bot, 
  Send, 
  X, 
  Sparkles, 
  ArrowRight, 
  Mic, 
  MicOff, 
  Volume2, 
  VolumeX
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const QUICK_CHIPS = [
  { label: '🧹 Maid & Cook Attendance Diary', query: 'How to track flat maid attendance and calculate leave deduction for monthly salary?' },
  { label: '🚰 Water Tanker & Society Splitter', query: 'How to split private water tanker cost equally or per-head among flats?' },
  { label: '🍱 Railway Station Food Guide', query: 'What famous foods are available on platforms like Ratlam Sev, Agra Petha, Surati Locho?' },
  { label: '🌙 24x7 Midnight Chemist Finder', query: 'Where to find verified 24-hour open pharmacies near railway stations and tech hubs?' },
  { label: '⚡ Flatmate AC & Electricity Splitter', query: 'How to split electricity bill fairly between AC and non-AC flatmates using sub-meter?' },
  { label: '🏥 Midnight Emergency Medical Kit', query: 'How to borrow thermometer, BP monitor or nebulizer from neighbors at 2 AM?' },
  { label: '🎫 Platform Ticket 2-Hr Expiry Timer', query: 'Track 120-minute validity countdown for ₹10 IRCTC platform ticket and find station gates' },
  { label: '📦 Society Shifting Box Swap', query: 'Find free cardboard moving cartons and bubble wrap from building neighbors' },
  { label: '🧳 Railway Coolie Rate Card', query: 'What are the official Railway coolie charges and how to share luggage trolley?' },
  { label: '📶 Flatmate Wi-Fi Splitter', query: 'How to test Wi-Fi speed and split broadband bill among flatmates?' },
  { label: '📜 30-Day Move-Out Notice', query: 'How to generate statutory 30-day legal notice to vacate flat and claim deposit?' },
  { label: '🪴 Society Pet & Plant Sitting', query: 'How to find trusted neighbors to care for pets or water plants while traveling?' },
  { label: '⏱️ Tatkal Radar & Timer', query: 'Show live countdown to 10 AM AC Tatkal and 11 AM Non-AC Tatkal booking' },
  { label: '👮 Tenant Police Verification', query: 'How to generate official police tenant verification form Annexure A?' },
  { label: '💵 Rent Budget Planner', query: 'Calculate safe rent limit for my salary in Bangalore or Pune' },
  { label: '🍛 Weekly Mess Menu', query: 'How to schedule weekly meals and vote for Sunday feast?' },
  { label: '🚨 Travel Safety SOS', query: 'How to trigger emergency SOS or simulated fake call?' },
  { label: '🚆 Live Train Status', query: 'Check live running status and delay for my train' },
  { label: '📄 HRA Rent Receipts', query: 'How to generate 12-month rent receipts with revenue stamp for HRA tax exemption?' },
  { label: '📍 Platform Coach Position', query: 'Where will my train coach stop on the platform?' },
  { label: '🛡️ Rental Scam Shield', query: 'How to check if a landlord or broker is a scammer?' },
  { label: '🚖 Station Cab Pool', query: 'How to share an Uber/Ola cab from the railway station?' },
  { label: '🛋️ Furniture Swap', query: 'Find pre-loved study desks and chairs at 70% off' },
  { label: '⚡ EV Scooter Charging', query: 'Find nearby 15A sockets to charge my electric scooter' },
  { label: '🍳 Society Cook Share', query: 'Find verified society cooks and split monthly charges' },
  { label: '🧳 Shifting Tempo Pool', query: 'How to share a Tata Ace mini-truck for flat shifting?' },
  { label: '🎡 Chore Wheel', query: 'Spin the roommate chore wheel to assign flat duties' },
  { label: '🪪 Verified Digital Pass', query: 'Show me my verified digital ID pass' },
  { label: '🚇 Metro Commute Radar', query: 'Show metro travel time and rent savings for tech parks' },
  { label: '🧾 Deposit Settlement Slip', query: 'Calculate move-out deposit refund and electricity deductions' },
  { label: '🚆 Swap Train Berth', query: 'How can I swap my Upper berth for a Lower berth?' },
  { label: '🍱 Train Food & Chai', query: 'How to order and share food on trains?' },
  { label: '🧠 Roommate Match Quiz', query: 'How does the 60-second roommate quiz work?' },
  { label: '📋 Room Inventory Audit', query: 'How to protect my security deposit with room inventory audit?' },
  { label: '🛠️ Borrow Society Tools', query: 'Can I borrow drills and appliances from neighbours?' },
  { label: '💰 Rent Split Khata', query: 'Calculate rent and utility split with UPI QR' },
  { label: '🏠 Rooms in Bengaluru', query: 'Show me verified room sharing in Bengaluru under ₹15k' },
];

export default function MarketplaceCopilot() {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { 
      id: 1, 
      sender: 'bot', 
      text: 'Hello! 👋 I am your **AI Copilot**. I can help you coordinate train seat swaps, find verified rooms, check roommate compatibility, or audit your room deposit. What can I do for you today?',
      action: { label: 'Explore All Tools ➔', path: '/explore' }
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [speechEnabled, setSpeechEnabled] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const speakText = (text) => {
    if (!speechEnabled || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const cleanText = text.replace(/[*_#•]/g, '').slice(0, 200);
    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = 'en-IN';
    utterance.rate = 1.05;
    window.speechSynthesis.speak(utterance);
  };

  const getSmartResponse = (query) => {
    const q = query.toLowerCase();

    // 00000a. Maid & Cook Attendance Diary
    if (q.includes('maid') || q.includes('cook attendance') || q.includes('bai') || q.includes('salary slip') || q.includes('kamwali') || q.includes('leave deduction') || q.includes('maid attendance')) {
      return {
        text: "🧹 **Maid & Cook Attendance Diary & Salary Splitter**:\n\nTrack daily present/absent/half-day marks for flat helpers, automatically deduct salary for unapproved leaves beyond paid quota, and split net payable salary equally among roommates with UPI QR!",
        action: { label: 'Open Maid Diary ➔', path: '/maid-tracker' }
      };
    }

    // 00000b. Water Tanker Splitter
    if (q.includes('tanker') || q.includes('water split') || q.includes('water bill') || q.includes('pani') || q.includes('tanker delivery') || q.includes('borewell')) {
      return {
        text: "🚰 **Water Tanker & Society Maintenance Splitter**:\n\nPool private water tankers (6,000L to 20,000L) across building flats during summer shortages, split bills equally or per-head, and broadcast announcements to society WhatsApp groups!",
        action: { label: 'Split Water Tanker ➔', path: '/water-split' }
      };
    }

    // 00000c. Station Famous Food Guide
    if (q.includes('station food') || q.includes('ratlam') || q.includes('petha') || q.includes('locho') || q.includes('bakarwadi') || q.includes('platform food') || q.includes('train food specialty')) {
      return {
        text: "🍱 **Famous Railway Station Food & Chai Guide**:\n\nDiscover authentic regional specialties on exact platform stalls (Ratlami Sev on PF 2, Agra Panchhi Petha on PF 1, Surati Locho on PF 1) and pool snack orders with coach co-passengers!",
        action: { label: 'Explore Station Flavours ➔', path: '/station-food' }
      };
    }

    // 00000d. 24x7 Midnight Chemist Finder
    if (q.includes('chemist') || q.includes('pharmacy') || q.includes('night medical') || q.includes('24x7 medicine') || q.includes('open chemist') || q.includes('apollo 24x7') || q.includes('dawai')) {
      return {
        text: "🌙 **24x7 Midnight Chemist & Pharmacy Finder**:\n\nLocate verified all-night open pharmacies and emergency drugstores near railway stations, tech hubs, and residential sectors in Bengaluru, Delhi-NCR, Mumbai, and Pune with 1-click calling!",
        action: { label: 'Find Night Chemist ➔', path: '/night-chemist' }
      };
    }

    // 0000a. AC & Electricity Splitter
    if (q.includes('ac') || q.includes('electricity') || q.includes('sub-meter') || q.includes('power bill') || q.includes('bijli') || q.includes('kwh') || q.includes('discom')) {
      return {
        text: "⚡ **Flatmate AC & Electricity Sub-Meter Splitter**:\n\nSplit common area electricity units (fridge, geyser, lights) equally across all flatmates, calculate room AC sub-meter kWh usage separately, and generate individual UPI QR payment codes!",
        action: { label: 'Split AC Bill ➔', path: '/ac-electricity-split' }
      };
    }

    // 0000b. Midnight Emergency Medical Kit
    if (q.includes('medicine') || q.includes('medical') || q.includes('thermometer') || q.includes('bp') || q.includes('nebulizer') || q.includes('first-aid') || q.includes('first aid') || q.includes('emergency kit')) {
      return {
        text: "🏥 **Society Midnight First-Aid & Emergency Kit**:\n\nBorrow critical diagnostic devices (thermometer, pulse oximeter, BP monitor, nebulizer) or sterile bandages from trusted neighbors in your building during midnight emergencies!",
        action: { label: 'Find First-Aid Kit ➔', path: '/medicine-swap' }
      };
    }

    // 0000c. Platform Ticket 2-Hr Expiry Timer
    if (q.includes('platform ticket') || q.includes('platform timer') || q.includes('gate') || q.includes('fob') || q.includes('tte fine') || q.includes('rule 138')) {
      return {
        text: "🎫 **IRCTC Platform Ticket 2-Hour Timer & Gate Guide**:\n\nTrack the mandatory 120-minute validity countdown to avoid ₹250+ TTE penalties under Section 138, view major station entry gates & escalators, and share live platform ETA with arriving passengers!",
        action: { label: 'Track Platform Timer ➔', path: '/platform-ticket' }
      };
    }

    // 0000d. Shifting Box & Carton Swap
    if (q.includes('box') || q.includes('carton') || q.includes('packaging') || q.includes('bubble wrap') || q.includes('moving box') || q.includes('shifting box')) {
      return {
        text: "📦 **Society Shifting Cartons & Packaging Box Swap**:\n\nGive away empty cardboard moving boxes after shifting or grab free sturdy 5-ply cartons and bubble wrap from building neighbors—zero packaging waste and saves ₹1,500!",
        action: { label: 'Explore Box Swap ➔', path: '/box-swap' }
      };
    }

    // 0001a. Railway Coolie Rate Card
    if (q.includes('coolie') || q.includes('porter') || q.includes('luggage') || q.includes('trolley') || q.includes('sahayak') || q.includes('wheelchair')) {
      return {
        text: "🧳 **Railway Coolie (Sahayak) Rate Card & Luggage Pool**:\n\nCheck official Indian Railways porter tariffs by station tier, pool 4-wheel platform trolleys with co-passengers to save 50%, and dispatch WhatsApp booking summaries!",
        action: { label: 'Open Coolie Rate Card ➔', path: '/coolie-rate' }
      };
    }

    // 0001b. Wi-Fi Speed & Bill Splitter
    if (q.includes('wifi') || q.includes('wi-fi') || q.includes('broadband') || q.includes('fiber') || q.includes('speed test') || q.includes('ping') || q.includes('internet bill')) {
      return {
        text: "📶 **Flatmate Wi-Fi Speed Diagnostic & Bill Splitter**:\n\nTest current download speed & ping latency in-browser, calculate per-flatmate broadband share (+18% GST), generate instant UPI payment QR, and dispatch WhatsApp payment links!",
        action: { label: 'Split Wi-Fi Bill ➔', path: '/wifi-split' }
      };
    }

    // 0001c. 30-Day Move-Out Legal Notice
    if (q.includes('vacat') || q.includes('move-out') || q.includes('notice') || q.includes('30 day') || q.includes('deposit refund') || q.includes('landlord notice') || q.includes('tenancy act')) {
      return {
        text: "📜 **Model Tenancy Act 30-Day Move-Out Notice Generator**:\n\nDraft a formal statutory legal notice to your landlord, lock in key handover & meter inspection dates, provide bank details for security deposit return, and print A4 PDF or send via WhatsApp!",
        action: { label: 'Draft Move-Out Notice ➔', path: '/vacating-notice' }
      };
    }

    // 0001d. Society Pet & Plant Sitting Swap
    if (q.includes('pet') || q.includes('dog') || q.includes('cat') || q.includes('plant') || q.includes('sitting') || q.includes('sitter') || q.includes('vacation care') || q.includes('water plants')) {
      return {
        text: "🪴 **Society Pet & Plant Sitting Swap Network**:\n\nConnect with verified apartment neighbors to feed dogs, cats, birds, and water balcony plants while traveling—zero commercial boarding fees, built on mutual neighbor trust & Karma points!",
        action: { label: 'Explore Pet & Plant Swap ➔', path: '/pet-sitting' }
      };
    }

    // 000a. Tatkal Radar
    if (q.includes('tatkal') || q.includes('10 am') || q.includes('11 am') || q.includes('booking timer') || q.includes('wl prediction') || q.includes('fast booking')) {
      return {
        text: "⏱️ **IRCTC Tatkal Radar & Speed Booker**:\n\nTrack the live countdown to 10:00 AM (AC) & 11:00 AM (Sleeper) Tatkal opening, generate 1-click fast passenger copy text, and calculate waiting list confirmation probability!",
        action: { label: 'Open Tatkal Radar ➔', path: '/tatkal-radar' }
      };
    }

    // 000b. Police Verification Form
    if (q.includes('police') || q.includes('tenant verification') || q.includes('annexure') || q.includes('police station') || q.includes('thana') || q.includes('tenant form')) {
      return {
        text: "👮 **State Police Tenant Verification Generator**:\n\nGenerate statutory Tenant Information Sheet (Annexure A) with tenant photo box, permanent address, local references, and landlord declaration ready for 1-click A4 print!",
        action: { label: 'Generate Police Form ➔', path: '/police-verification' }
      };
    }

    // 000c. Rent Budget Planner
    if (q.includes('budget') || q.includes('salary') || q.includes('50/30/20') || q.includes('how much rent') || q.includes('safe rent') || q.includes('locality budget')) {
      return {
        text: "💵 **Tier-1 City Rent & Salary Budget Planner**:\n\nCalculate your 30% safe rent ceiling, living essentials, and savings based on in-hand salary, plus discover recommended localities in Bangalore, Pune, Delhi-NCR, and Mumbai!",
        action: { label: 'Plan Rent Budget ➔', path: '/rent-budget' }
      };
    }

    // 000d. Mess Menu Planner
    if (q.includes('mess') || q.includes('menu') || q.includes('khana') || q.includes('meal') || q.includes('sunday feast') || q.includes('grocery kitty') || q.includes('ration')) {
      return {
        text: "🍛 **Weekly Mess Menu & Grocery Kitty Planner**:\n\nPlan 7-day flat meals (breakfast, lunch, tea, dinner), vote on Sunday special feasts with flatmates, and split monthly grocery & cook expenses equally!",
        action: { label: 'Open Mess Planner ➔', path: '/mess-menu' }
      };
    }

    // 00a. Emergency Travel SOS
    if (q.includes('sos') || q.includes('emergency') || q.includes('fake call') || q.includes('night safety') || q.includes('siren') || q.includes('women helpline') || q.includes('112') || q.includes('unsafe')) {
      return {
        text: "🚨 **Travel Emergency Safety & Fake Call Hub**:\n\nTrigger 1-tap live GPS WhatsApp broadcast to emergency contacts, sound high-decibel distress siren, or trigger a realistic fake call from Papa/Police to exit unsafe situations!",
        action: { label: 'Open Emergency SOS Hub ➔', path: '/sos-safety' }
      };
    }

    // 00b. Live Train Running Status
    if (q.includes('running status') || q.includes('live train') || q.includes('delay') || q.includes('live status') || q.includes('train location') || q.includes('where is my train')) {
      return {
        text: "🚆 **Live Train Running Status & Delay Alert**:\n\nTrack real-time train location, live delay in minutes, upcoming station platform numbers, and voice audio announcement!",
        action: { label: 'Track Live Train Status ➔', path: '/live-train-status' }
      };
    }

    // 0a. HRA Rent Receipts
    if (q.includes('receipt') || q.includes('hra') || q.includes('tax') || q.includes('stamp') || q.includes('landlord pan') || q.includes('rent slip') || q.includes('10(13a)')) {
      return {
        text: "📄 **HRA Rent Receipts Generator (Sec 10(13A))**:\n\nGenerate compliant monthly rent receipts for income tax HRA exemption with landlord PAN check, revenue stamp simulation, and 1-click A4 print!",
        action: { label: 'Generate HRA Rent Receipts ➔', path: '/rent-receipts' }
      };
    }

    // 0b. Coach Position Locator
    if (q.includes('coach') || q.includes('platform') || q.includes('rake') || q.includes('b1') || q.includes('s1') || q.includes('engine') || q.includes('pantry') || q.includes('train position') || q.includes('rake composition')) {
      return {
        text: "📍 **Platform Coach Position & Rake Locator**:\n\nFind exactly where your coach (S1-S8, B1-B6, A1-A3, H1, PC) will stop along the 24-coach platform so you can stand right at your coach gate before train arrival!",
        action: { label: 'Open Coach Position Locator ➔', path: '/coach-position' }
      };
    }

    // 1aaaaa. Scam Shield
    if (q.includes('scam') || q.includes('fraud') || q.includes('fake') || q.includes('army') || q.includes('gate pass') || q.includes('fraudulent') || q.includes('cheat')) {
      return {
        text: "🛡️ **Landlord & Broker Scam Shield**:\n\nScan landlord phone numbers and UPI IDs against cyber fraud databases, check suspicious deals with our 30-second fraud risk meter, and report fake brokers!",
        action: { label: 'Open Scam Shield Scanner ➔', path: '/scam-shield' }
      };
    }

    // 1aaaa. Station Cab Pool
    if (q.includes('cab') || q.includes('taxi') || q.includes('uber') || q.includes('ola') || q.includes('auto') || q.includes('station cab')) {
      return {
        text: "🚖 **Station Cab & Auto Sharing Pool**:\n\nArriving at New Delhi, Bengaluru, or Pune station? Pool an Uber XL, Ola Prime, or Auto with co-passengers on your train heading to your tech park and save ₹500 - ₹700 on cab fare!",
        action: { label: 'Explore Station Cab Pools ➔', path: '/cab-pool' }
      };
    }

    // 1bbbb. Furniture Swap
    if (q.includes('furniture') || q.includes('chair') || q.includes('desk') || q.includes('table') || q.includes('fridge') || q.includes('mattress') || q.includes('appliance')) {
      return {
        text: "🛋️ **Flatmate Furniture & Appliance Swap**:\n\nMoving out? Buy or sell pre-loved study desks, ergonomic chairs, fridges, and mattresses directly with incoming flatmates in your neighborhood at 70% off retail prices!",
        action: { label: 'Browse Furniture Deals ➔', path: '/furniture-swap' }
      };
    }

    // 1aaa. EV Charging Socket
    if (q.includes('ev') || q.includes('charging') || q.includes('socket') || q.includes('scooter') || q.includes('ola') || q.includes('ather') || q.includes('battery')) {
      return {
        text: "⚡ **EV Scooter & Bike Socket Sharing**:\n\nFind verified 15A home and society sockets nearby to charge your Ola, Ather, or electric vehicle for just ₹15/hr, or list your parking plug point to earn passive income!",
        action: { label: 'Explore EV Charging Points ➔', path: '/ev-charging' }
      };
    }

    // 1aa. Cook & Maid Share
    if (q.includes('cook') || q.includes('maid') || q.includes('khana banana') || q.includes('roti') || q.includes('domestic help') || q.includes('rasoi')) {
      return {
        text: "🍳 **Society Cook & Maid Sharing**:\n\nFind verified home cooks recommended by building flatmates. Share monthly salary between 2 flats to cut eating and meal preparation costs by 50%!",
        action: { label: 'Explore Society Cooks ➔', path: '/cook-share' }
      };
    }

    // 1a. Shifting Tempo Pool
    if (q.includes('shifting') || q.includes('tempo') || q.includes('porter') || q.includes('truck') || q.includes('tata ace') || q.includes('move flat') || q.includes('relocation')) {
      return {
        text: "🧳 **Flat Shifting & Tempo Pooling**:\n\nSplit Tata Ace, Porter 3-Wheeler, and mini-truck moving costs by 50% by sharing vehicle space with neighbors moving along the same corridor on month-end!",
        action: { label: 'Explore Shifting Pools ➔', path: '/shifting-pool' }
      };
    }

    // 1. Digital Pass
    if (q.includes('chore') || q.includes('wheel') || q.includes('duty') || q.includes('dishes') || q.includes('bartan') || q.includes('kachra') || q.includes('safai')) {
      return {
        text: "🎡 **Roommate Chore & Duty Wheel**:\n\nSpin the wheel to impartially assign daily flat duties (dishes, trash, groceries, sweeping) and send friendly WhatsApp duty alerts to flatmates!",
        action: { label: 'Spin Chore Wheel ➔', path: '/chore-wheel' }
      };
    }

    if (q.includes('pass') || q.includes('id') || q.includes('digilocker') || q.includes('card') || q.includes('identity') || q.includes('pehchan')) {
      return {
        text: "🪪 **Verified Digital ID Pass**:\n\nOur DigiLocker-style cryptographic pass certifies your UIDAI Government ID, 5.0★ Community Karma score, and verified traveler/tenant status with a scannable QR code!",
        action: { label: 'View Verified Digital Pass ➔', path: '/digital-id' }
      };
    }

    // 1b. Commute Radar
    if (q.includes('commute') || q.includes('metro') || q.includes('radar') || q.includes('tech park') || q.includes('office') || q.includes('travel time') || q.includes('manyata') || q.includes('cyber city')) {
      return {
        text: "🚇 **Office & Metro Commute Radar**:\n\nAnalyze metro lines, travel minutes, and rent savings across Bangalore (Manyata, Electronic City), Delhi-NCR (Cyber City, Noida 62), Mumbai BKC, and Pune Hinjewadi!",
        action: { label: 'Launch Commute Radar ➔', path: '/commute-radar' }
      };
    }

    // 1c. Deposit Settlement & Refund Slip
    if (q.includes('deposit') || q.includes('refund') || q.includes('settlement') || q.includes('deduction') || q.includes('security deposit') || q.includes('meter reading') || q.includes('painting')) {
      return {
        text: "🧾 **Move-Out Security Deposit Settlement Slip**:\n\nCalculate sub-meter electricity readings, itemized maintenance touchups, and generate an official A4 settlement slip with instant WhatsApp dispatch & UPI QR!",
        action: { label: 'Generate Deposit Settlement Slip ➔', path: '/deposit-settlement' }
      };
    }

    // 2. Train Food & Chai Pool
    if (q.includes('food') || q.includes('chai') || q.includes('khana') || q.includes('dabba') || q.includes('snack') || q.includes('catering') || q.includes('irctc')) {
      return {
        text: "🍱 **Train Food & Chai Pooling**:\n\nSplit Domino's, Haldiram's minimum order charges at upcoming station halts (Kota, Kanpur, Bhopal), or share homemade regional delicacies with co-passengers!",
        action: { label: 'Open Train Food Pool ➔', path: '/train-food-share' }
      };
    }

    // 3. Roommate Compatibility Quiz
    if (q.includes('quiz') || q.includes('compatibility') || q.includes('vibe') || q.includes('score') || q.includes('lifestyle')) {
      return {
        text: "🧠 **60-Second AI Roommate Quiz**:\n\nAnswer 6 quick questions on Sleep schedule, Diet, Cleanliness, Guests, WFH, and Pets to calculate your 94% compatibility match score!",
        action: { label: 'Start Roommate Quiz ➔', path: '/roommate-quiz' }
      };
    }

    // 4. Room Inventory Audit
    if (q.includes('inventory') || q.includes('audit') || q.includes('deposit') || q.includes('damage') || q.includes('meter') || q.includes('landlord')) {
      return {
        text: "📋 **Room Inventory & Deposit Protection**:\n\nAudit 8 fixture conditions (AC, switchboards, geyser, locks), log initial EB sub-meter units, capture dual digital signatures, and download an official legal A4 certificate!",
        action: { label: 'Open Room Inventory Audit ➔', path: '/room-inventory' }
      };
    }

    // 5. Tool Library
    if (q.includes('tool') || q.includes('drill') || q.includes('borrow') || q.includes('ladder') || q.includes('gadget') || q.includes('appliance')) {
      return {
        text: "🛠️ **Hyperlocal Society Tool Library**:\n\nBorrow Bosch drills, step ladders, car pressure washers, and camping tents from neighbours for ₹50/day or free!",
        action: { label: 'Explore Tool Library ➔', path: '/item-sharing' }
      };
    }

    // 6. Rent & Utility Split
    if (q.includes('split') || q.includes('khata') || q.includes('calculate') || q.includes('bill') || q.includes('upi') || q.includes('hisab')) {
      return {
        text: "💰 **Roommate Rent & Utility Split Khata**:\n\nCalculate unequal/master bed splits, auto-split Wi-Fi and electricity bills, and generate dynamic UPI QR codes for instant settlement!",
        action: { label: 'Open Split Khata ➔', path: '/calculator' }
      };
    }

    // 7. Legal Agreement
    if (q.includes('agreement') || q.includes('deed') || q.includes('contract') || q.includes('stamp') || q.includes('legal')) {
      return {
        text: "📜 **E-Stamped Roommate Agreement**:\n\nDraft an official ₹100 E-Stamped legal rental deed with state watermark (Delhi, Karnataka, Maharashtra, UP) and instant A4 printable format!",
        action: { label: 'Draft Rental Deed ➔', path: '/agreement' }
      };
    }

    // 8. PNR Status
    if (q.includes('pnr') || q.includes('confirmation') || q.includes('status')) {
      return {
        text: "🚆 **Live PNR Status Tracker**:\n\nCheck live confirmation probability, coach, and berth details for your 10-digit Indian Railways PNR number!",
        action: { label: 'Track PNR Status ➔', path: '/pnr-status' }
      };
    }

    // 9. Train Seat Swap
    if (q.includes('train') || q.includes('berth') || q.includes('seat') || q.includes('swap') || q.includes('upper') || q.includes('lower') || q.includes('12951')) {
      return {
        text: "🚆 **Train Seat & Berth Exchange Coordination**:\n\nSwap Upper/Middle berths for Lower or Side Lower with confirmed passengers on trains like 12951 Mumbai Rajdhani, 22436 Vande Bharat, etc. Physical exchange is done under Section 53 voluntary guidelines with TTE authorization!",
        action: { label: 'View Train Exchange Offers ➔', path: '/trains' }
      };
    }

    // 10. Rooms & PGs
    if (q.includes('room') || q.includes('bengaluru') || q.includes('flat') || q.includes('pg') || q.includes('hostel') || q.includes('rent')) {
      return {
        text: "🏠 **Verified Accommodation Discovery**:\n\nZero-brokerage verified rooms, hostels & executive PGs in Bengaluru, Mumbai, Delhi-NCR, and Pune starting from ₹8,500/month!",
        action: { label: 'Explore Rooms & PGs ➔', path: '/rooms' }
      };
    }

    // 11. Flatmates
    if (q.includes('flatmate') || q.includes('roommate') || q.includes('partner')) {
      return {
        text: "🤝 **Smart Lifestyle Compatibility Matcher**:\n\nConnect with compatible flatmates based on sleep schedule, cleanliness standards, and dietary alignments!",
        action: { label: 'Find Flatmates ➔', path: '/flatmates' }
      };
    }

    return {
      text: "Hello! HiSoft Unified Sharing connects travelers for voluntary train seat coordination and verified room/flatmate sharing across India. You can ask me to find train berths, rooms, flatmates, or open smart utilities!",
      action: { label: 'Explore All Categories ➔', path: '/explore' }
    };
  };

  const handleSend = (textToSend) => {
    const text = textToSend || input;
    if (!text.trim()) return;

    const userMsg = { id: Date.now(), sender: 'user', text };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);
      const replyObj = getSmartResponse(text);
      setMessages((prev) => [
        ...prev, 
        { 
          id: Date.now() + 1, 
          sender: 'bot', 
          text: replyObj.text,
          action: replyObj.action
        }
      ]);
      speakText(replyObj.text);
    }, 400);
  };

  const handleVoiceListen = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert('Speech recognition is not supported in this browser. Please type your query in the box.');
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.lang = 'en-IN';
      recognition.continuous = false;
      recognition.interimResults = false;

      recognition.onstart = () => setIsListening(true);
      recognition.onresult = (e) => {
        const transcript = e.results[0][0].transcript;
        setInput(transcript);
        handleSend(transcript);
        setIsListening(false);
      };
      recognition.onerror = () => setIsListening(false);
      recognition.onend = () => setIsListening(false);
      recognition.start();
    } catch {
      setIsListening(false);
    }
  };

  return (
    <div className="fixed bottom-18 right-3 sm:bottom-6 sm:right-6 z-50">
      
      {/* Floating Launcher Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="flex items-center space-x-2.5 p-2.5 sm:px-4 sm:py-3 rounded-full hisoft-btn-primary shadow-[0_10px_30px_rgba(2,132,199,0.35)] hover:scale-105 active:scale-95 transition-all duration-200 group cursor-pointer"
          title="Open AI Marketplace Copilot (Safar-Mitra)"
        >
          <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-white backdrop-blur-xs">
            <Sparkles className="w-4 h-4 animate-spin-slow" />
          </div>
          <div className="text-left hidden sm:block">
            <span className="text-xs font-black block leading-none text-white">Safar-Mitra AI</span>
            <span className="text-[10px] text-sky-100 font-bold block mt-0.5">Voice &amp; Smart Match</span>
          </div>
        </button>
      )}

      {/* Floating Chat Modal */}
      {isOpen && (
        <div className="w-[calc(100vw-24px)] max-w-[420px] h-[72vh] sm:h-[560px] bg-white dark:bg-slate-900 rounded-3xl shadow-[0_20px_50px_rgba(2,132,199,0.25)] border border-[#bae6fd] dark:border-slate-800 flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200">
          
          {/* Header */}
          <div className="p-3.5 bg-gradient-to-r from-[#1a56db] to-[#0284c7] text-white flex items-center justify-between shadow-xs">
            <div className="flex items-center space-x-2.5">
              <div className="w-8 h-8 rounded-xl bg-white/15 flex items-center justify-center backdrop-blur-md">
                <Bot className="w-4 h-4 text-white" />
              </div>
              <div>
                <h3 className="font-black text-xs tracking-tight flex items-center space-x-1.5">
                  <span>Safar-Mitra AI Copilot</span>
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                </h3>
                <span className="text-[9px] text-sky-100 font-bold block">
                  HiSoft Intelligent Travel &amp; Living Engine
                </span>
              </div>
            </div>

            <div className="flex items-center space-x-1.5">
              <button
                type="button"
                onClick={() => setSpeechEnabled(!speechEnabled)}
                className={`w-7 h-7 rounded-full flex items-center justify-center transition cursor-pointer ${
                  speechEnabled ? 'bg-amber-400 text-slate-900 shadow-xs' : 'bg-white/10 hover:bg-white/20 text-white'
                }`}
                title={speechEnabled ? 'Mute AI voice output' : 'Enable AI voice output'}
              >
                {speechEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
              </button>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Messages Area */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-[#f8fafc] dark:bg-slate-950 text-xs">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex items-start gap-2.5 ${
                  m.sender === 'user' ? 'justify-end' : 'justify-start'
                }`}
              >
                {m.sender === 'bot' && (
                  <div className="w-7 h-7 rounded-xl bg-gradient-to-tr from-[#1a56db] to-[#0284c7] text-white flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5 shadow-xs">
                    AI
                  </div>
                )}
                
                <div
                  className={`p-3 rounded-2xl max-w-[85%] leading-relaxed ${
                    m.sender === 'user'
                      ? 'bg-[#0284c7] text-white font-semibold rounded-tr-xs shadow-xs'
                      : 'bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 border border-[#bae6fd]/70 dark:border-slate-800 rounded-tl-xs shadow-2xs'
                  }`}
                >
                  <p className="whitespace-pre-line text-xs font-medium">{m.text}</p>
                  
                  {/* 1-Click Interactive Navigation Pill */}
                  {m.action && (
                    <button
                      type="button"
                      onClick={() => {
                        navigate(m.action.path);
                        setIsOpen(false);
                      }}
                      className="mt-2.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 text-white font-extrabold text-[11px] shadow-xs flex items-center space-x-1.5 transition cursor-pointer"
                    >
                      <span>{m.action.label}</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  )}
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex items-center space-x-2 text-slate-400 text-xs italic pl-9">
                <span className="w-2 h-2 bg-[#0284c7] rounded-full animate-bounce" />
                <span className="w-2 h-2 bg-[#0284c7] rounded-full animate-bounce [animation-delay:0.2s]" />
                <span className="w-2 h-2 bg-[#0284c7] rounded-full animate-bounce [animation-delay:0.4s]" />
                <span className="text-[10px] font-bold text-[#0284c7]">Safar-Mitra is thinking...</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Suggestion Chips */}
          <div className="p-2 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 flex items-center space-x-1.5 overflow-x-auto scrollbar-none">
            {QUICK_CHIPS.map((chip, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handleSend(chip.query)}
                className="px-2.5 py-1 rounded-full bg-[#f0f9ff] dark:bg-slate-800 hover:bg-[#e0f2fe] text-[#0284c7] dark:text-sky-300 text-[10px] font-bold border border-[#bae6fd] dark:border-slate-700 whitespace-nowrap shrink-0 transition cursor-pointer"
              >
                {chip.label}
              </button>
            ))}
          </div>

          {/* Input Box with Voice Mic */}
          <div className="p-2.5 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 flex items-center space-x-2">
            <button
              type="button"
              onClick={handleVoiceListen}
              className={`p-2 rounded-xl transition cursor-pointer shrink-0 ${
                isListening 
                  ? 'bg-rose-500 text-white animate-pulse' 
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
              }`}
              title={isListening ? 'Listening to voice...' : 'Click to speak query'}
            >
              {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
            </button>

            <input
              type="text"
              placeholder={isListening ? 'Listening to voice...' : 'Ask about trains, rooms, food pool, quiz...'}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              className="flex-1 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs outline-none focus:border-[#0284c7] bg-[#f8fafc] dark:bg-slate-800 text-slate-800 dark:text-white font-medium"
            />
            
            <button
              type="button"
              onClick={() => handleSend()}
              disabled={!input.trim()}
              className="p-2 rounded-xl hisoft-btn-primary text-white disabled:opacity-40 transition shrink-0 cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>
      )}

    </div>
  );
}
