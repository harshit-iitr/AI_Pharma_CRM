import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  UtensilsCrossed,
  Calendar,
  Vote,
  Share2,
  CheckCircle2,
  Plus,
  Sparkles,
  Users,
  Wallet
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useToast } from '../context/ToastContext';
import { useUtilityRecord } from '../hooks/useUtilityRecord';

const DEFAULT_WEEKLY_MENU = {
  Monday: {
    breakfast: 'Poha & Masala Chai',
    lunch: 'Dal Tadka, Jeera Rice, Bhindi Masala & Rotis',
    snacks: 'Biscuits & Ginger Tea',
    dinner: 'Aloo Gobi, Yellow Dal & Phulkas'
  },
  Tuesday: {
    breakfast: 'Idli Sambar & Coconut Chutney',
    lunch: 'Rajma Chawal, Boondi Raita & Salad',
    snacks: 'Roasted Makhana & Coffee',
    dinner: 'Egg Curry / Paneer Bhurji & Parathas'
  },
  Wednesday: {
    breakfast: 'Aloo Paratha with Curd & Pickle',
    lunch: 'Kadai Paneer, Mix Veg, Steamed Rice & Rotis',
    snacks: 'Veg Sandwich & Chai',
    dinner: 'Khichdi, Papad, Pickle & Curd'
  },
  Thursday: {
    breakfast: 'Upma with Lemon & Peanuts',
    lunch: 'Chole, Bhature / Rice & Onion Salad',
    snacks: 'Rusk & Masala Tea',
    dinner: 'Dal Makhani, Jeera Aloo & Rotis'
  },
  Friday: {
    breakfast: 'Methi Thepla & Fresh Curd',
    lunch: 'Sambar Rice, Aloo Fry & Appalam',
    snacks: 'Samosa / Puffs & Green Chutney',
    dinner: 'Pav Bhaji with Butter Toasted Pav'
  },
  Saturday: {
    breakfast: 'Masala Dosa & Sambar',
    lunch: 'Veg Pulao, Paneer Curry & Raita',
    snacks: 'Bhel Puri & Lemonade',
    dinner: 'Matar Paneer, Dal Fry & Tandoori Rotis'
  },
  Sunday: {
    breakfast: 'Puri Sabji & Halwa Special',
    lunch: '👑 Special Sunday Feast (Voted Option)',
    snacks: 'Pakoras & Adrak Chai',
    dinner: 'Light Khichdi / Dosa & Tomato Chutney'
  }
};

export default function MessMenuPage() {
  const { lang } = useLanguage();
  const toast = useToast();

  const [activeDay, setActiveDay] = useState('Monday');
  const [weeklyMenu, setWeeklyMenu] = useState(DEFAULT_WEEKLY_MENU);

  // Sunday Special Voting state
  const [votes, setVotes] = useState({
    'Paneer Butter Masala & Naan': 4,
    'Hyderabadi Dum Biryani (Veg/Chicken)': 7,
    'Chole Bhature & Lassi': 3,
    'South Indian Grand Thali': 2
  });
  const [hasVoted, setHasVoted] = useState(false);

  // Monthly Ration Kitty
  const [totalGrocery, setTotalGrocery] = useState(12000);
  const [cookSalary, setCookSalary] = useState(4000);
  const [roommatesCount, setRoommatesCount] = useState(3);

  const perPersonTotal = Math.round((totalGrocery + cookSalary) / roommatesCount);

  const { saveUtility } = useUtilityRecord('mess_menu_kitty', 'Weekly Mess Menu & Grocery Kitty', (d) => {
    if (d.weeklyMenu) setWeeklyMenu(d.weeklyMenu);
    if (d.votes) setVotes(d.votes);
    if (d.totalGrocery !== undefined) setTotalGrocery(Number(d.totalGrocery));
    if (d.cookSalary !== undefined) setCookSalary(Number(d.cookSalary));
    if (d.roommatesCount) setRoommatesCount(Number(d.roommatesCount));
  });

  const handleVote = (dish) => {
    if (hasVoted) {
      toast.warning('You have already submitted your meal vote for this Sunday.');
      return;
    }
    const nextVotes = { ...votes, [dish]: votes[dish] + 1 };
    setVotes(nextVotes);
    setHasVoted(true);
    saveUtility({ weeklyMenu, votes: nextVotes, totalGrocery, cookSalary, roommatesCount }, totalGrocery + cookSalary);
    toast.success(`Vote registered for ${dish}!`);
  };

  const handleShareWhatsApp = () => {
    saveUtility({ weeklyMenu, votes, totalGrocery, cookSalary, roommatesCount }, totalGrocery + cookSalary);
    const today = weeklyMenu[activeDay];
    const text = `🍽️ *Today's Flat Mess Menu (${activeDay})*:\n\n☕ *Breakfast*: ${today.breakfast}\n🍛 *Lunch*: ${today.lunch}\n🥪 *Evening Snacks*: ${today.snacks}\n🍲 *Dinner*: ${today.dinner}\n\nShared via Unified Sharing Mess Planner: ${window.location.origin}/mess-menu`;
    const waUrl = `https://wa.me/?text=${encodeURIComponent(text)}`;
    window.open(waUrl, '_blank');
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 py-8 px-4 sm:px-6 lg:px-8 transition-colors">
      <div className="max-w-6xl mx-auto space-y-6">

        {/* Hero Header */}
        <div className="bg-gradient-to-r from-orange-600 via-amber-600 to-rose-700 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-white/10 text-xs font-semibold text-orange-200 mb-2">
              <Sparkles className="w-3.5 h-3.5 text-orange-300" />
              <span>Co-Living Meal & Kitty Planner</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white flex items-center gap-2.5">
              <UtensilsCrossed className="w-8 h-8 text-orange-300" />
              <span>Weekly Mess Menu & Grocery Kitty</span>
            </h1>
            <p className="text-xs sm:text-sm text-orange-100 mt-1 max-w-xl">
              Schedule 7-day flat meals, vote on Sunday special feasts, and split monthly grocery kitty equally among flatmates.
            </p>
          </div>

          <button
            type="button"
            onClick={handleShareWhatsApp}
            className="px-5 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-black text-xs flex items-center space-x-2 shadow-lg shadow-emerald-500/25 cursor-pointer transition active:scale-95 shrink-0 self-start sm:self-auto"
          >
            <Share2 className="w-4 h-4" />
            <span>WhatsApp Today's Menu</span>
          </button>
        </div>

        {/* 7-Day Day Selector Pills */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-none">
          {Object.keys(weeklyMenu).map((day) => (
            <button
              key={day}
              type="button"
              onClick={() => setActiveDay(day)}
              className={`px-4 py-2.5 rounded-2xl text-xs font-bold transition whitespace-nowrap cursor-pointer ${
                activeDay === day
                  ? 'bg-amber-600 text-white shadow-md font-black scale-105'
                  : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-100'
              }`}
            >
              {day}
            </button>
          ))}
        </div>

        {/* Active Day 4-Meal Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          
          {/* Breakfast */}
          <div className="bg-white dark:bg-slate-800 rounded-3xl p-5 border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-700">
                <span className="text-xs font-black uppercase text-amber-600">Breakfast</span>
                <span className="text-[10px] text-slate-400 font-bold">08:00 - 09:30 AM</span>
              </div>
              <p className="text-sm font-black text-slate-900 dark:text-white mt-3 leading-relaxed">
                {weeklyMenu[activeDay].breakfast}
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-700 text-[10px] text-slate-400">
              Cook: Prepared fresh in morning
            </div>
          </div>

          {/* Lunch */}
          <div className="bg-white dark:bg-slate-800 rounded-3xl p-5 border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-700">
                <span className="text-xs font-black uppercase text-emerald-600">Lunch</span>
                <span className="text-[10px] text-slate-400 font-bold">01:00 - 02:30 PM</span>
              </div>
              <p className="text-sm font-black text-slate-900 dark:text-white mt-3 leading-relaxed">
                {weeklyMenu[activeDay].lunch}
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-700 text-[10px] text-slate-400">
              Includes curd, salad &amp; warm rotis
            </div>
          </div>

          {/* Evening Snacks */}
          <div className="bg-white dark:bg-slate-800 rounded-3xl p-5 border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-700">
                <span className="text-xs font-black uppercase text-sky-600">Evening Tea</span>
                <span className="text-[10px] text-slate-400 font-bold">05:30 - 06:30 PM</span>
              </div>
              <p className="text-sm font-black text-slate-900 dark:text-white mt-3 leading-relaxed">
                {weeklyMenu[activeDay].snacks}
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-700 text-[10px] text-slate-400">
              Quick break for WFH / study hours
            </div>
          </div>

          {/* Dinner */}
          <div className="bg-white dark:bg-slate-800 rounded-3xl p-5 border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-700">
                <span className="text-xs font-black uppercase text-purple-600">Dinner</span>
                <span className="text-[10px] text-slate-400 font-bold">08:30 - 10:00 PM</span>
              </div>
              <p className="text-sm font-black text-slate-900 dark:text-white mt-3 leading-relaxed">
                {weeklyMenu[activeDay].dinner}
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-700 text-[10px] text-slate-400">
              Fresh hot rotis made by evening cook
            </div>
          </div>

        </div>

        {/* Sunday Special Voting Poll & Monthly Kitty Splitter */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* Sunday Special Voting Poll */}
          <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
            <div className="flex items-center space-x-2 pb-3 border-b border-slate-100 dark:border-slate-700">
              <Vote className="w-5 h-5 text-amber-600" />
              <div>
                <h3 className="text-sm font-black text-slate-900 dark:text-white">
                  Sunday Feast Voting Poll
                </h3>
                <p className="text-xs text-slate-500">Vote on the weekend special meal before Saturday night.</p>
              </div>
            </div>

            <div className="space-y-2.5">
              {Object.entries(votes).map(([dish, count]) => (
                <div
                  key={dish}
                  className="p-3.5 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/50 flex items-center justify-between"
                >
                  <div>
                    <div className="text-xs font-bold text-slate-900 dark:text-white">{dish}</div>
                    <div className="text-[10px] text-slate-500">{count} votes received</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleVote(dish)}
                    className="px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-black text-[11px] cursor-pointer transition active:scale-95"
                  >
                    Vote
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Monthly Kitty & Ration Split Calculator */}
          <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
            <div className="flex items-center space-x-2 pb-3 border-b border-slate-100 dark:border-slate-700">
              <Wallet className="w-5 h-5 text-emerald-600" />
              <div>
                <h3 className="text-sm font-black text-slate-900 dark:text-white">
                  Monthly Food Kitty Splitter
                </h3>
                <p className="text-xs text-slate-500">Equal division of groceries, gas cylinder, and cook salary.</p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 text-xs">
              <div>
                <label className="block text-slate-500 font-bold mb-1">Groceries (₹)</label>
                <input
                  type="number"
                  value={totalGrocery}
                  onChange={(e) => setTotalGrocery(parseInt(e.target.value, 10) || 0)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 font-bold"
                />
              </div>

              <div>
                <label className="block text-slate-500 font-bold mb-1">Cook Salary (₹)</label>
                <input
                  type="number"
                  value={cookSalary}
                  onChange={(e) => setCookSalary(parseInt(e.target.value, 10) || 0)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 font-bold"
                />
              </div>

              <div>
                <label className="block text-slate-500 font-bold mb-1">Flatmates</label>
                <input
                  type="number"
                  min="1"
                  max="12"
                  value={roommatesCount}
                  onChange={(e) => setRoommatesCount(Math.max(1, parseInt(e.target.value, 10) || 1))}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 font-bold"
                />
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 text-center mt-3">
              <span className="text-[10px] font-black uppercase text-emerald-700 dark:text-emerald-400">
                Each Flatmate Owes This Month
              </span>
              <div className="text-3xl font-black font-mono text-slate-900 dark:text-white mt-0.5">
                ₹{perPersonTotal.toLocaleString('en-IN')}
              </div>
              <div className="text-[10px] text-slate-500 mt-1">
                (₹{(totalGrocery + cookSalary).toLocaleString('en-IN')} total split among {roommatesCount} people)
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
