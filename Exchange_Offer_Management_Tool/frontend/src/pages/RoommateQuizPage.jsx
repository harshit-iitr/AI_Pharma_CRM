import React, { useState } from 'react';
import { 
  Sparkles, 
  CheckCircle2, 
  ArrowRight, 
  RotateCcw, 
  Moon, 
  Utensils, 
  Volume2, 
  Dog, 
  Laptop, 
  Smartphone
} from 'lucide-react';
import { Link } from 'react-router-dom';

export default function RoommateQuizPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState({
    sleep: null,
    food: null,
    clean: null,
    guests: null,
    work: null,
    pets: null,
  });
  const [showResult, setShowResult] = useState(false);

  const questions = [
    {
      id: 'sleep',
      title: 'What is your regular sleep schedule?',
      subtitle: 'Avoid late-night lighting & disturbance disputes',
      icon: Moon,
      options: [
        { id: 'early', title: 'Early Bird (10 PM - 6 AM)', desc: 'Asleep before 11 PM, quiet mornings' },
        { id: 'normal', title: 'Balanced (12 AM - 8 AM)', desc: 'Standard weekday sleep routine' },
        { id: 'night_owl', title: 'Night Owl (2 AM - 10 AM)', desc: 'Late night study/coding/gaming' },
      ]
    },
    {
      id: 'food',
      title: 'What are your kitchen & food preferences?',
      subtitle: 'Ensuring kitchen comfort and cooking harmony',
      icon: Utensils,
      options: [
        { id: 'pure_veg', title: 'Strict Pure Veg / Jain', desc: 'Prefer vegetarian only kitchen utensils' },
        { id: 'non_veg_ok', title: 'Non-Veg Friendly', desc: 'Comfortable with all food cooked at home' },
        { id: 'no_cooking', title: 'Ordering Out / Tiffin', desc: 'Rarely cook, rely on Swiggy or meal service' },
      ]
    },
    {
      id: 'clean',
      title: 'What is your room cleanliness standard?',
      subtitle: 'Setting mutual expectations for chores',
      icon: Sparkles,
      options: [
        { id: 'ocd', title: 'Daily Pristine (OCD Clean)', desc: 'Everything wiped and put away immediately' },
        { id: 'regular', title: 'Weekly Maid Routine', desc: 'Maid sweeps daily, deep clean on weekends' },
        { id: 'relaxed', title: 'Chill & Relaxed', desc: 'A little mess does not bother me' },
      ]
    },
    {
      id: 'guests',
      title: 'How do you feel about guests and weekend parties?',
      subtitle: 'Privacy vs social life balance in the flat',
      icon: Volume2,
      options: [
        { id: 'quiet', title: 'Quiet Sanctuary', desc: 'No loud parties; prior notice for any guests' },
        { id: 'social_weekend', title: 'Weekend Socials OK', desc: 'Friends visiting for board games or dinner' },
        { id: 'party', title: 'Lively & Open House', desc: 'Love hosting get-togethers and friends' },
      ]
    },
    {
      id: 'work',
      title: 'What does your work/study day look like?',
      subtitle: 'Bandwidth and daytime presence at home',
      icon: Laptop,
      options: [
        { id: 'wfh', title: '100% Work From Home (WFH)', desc: 'Home all day taking calls; need quiet space' },
        { id: 'office', title: 'Goes to Office Daily', desc: 'Out 9 AM to 7 PM on weekdays' },
        { id: 'hybrid', title: 'Hybrid (2-3 days WFH)', desc: 'Mix of office days and home days' },
      ]
    },
    {
      id: 'pets',
      title: 'What is your comfort level with pets?',
      subtitle: 'Cats, dogs, and allergy safety',
      icon: Dog,
      options: [
        { id: 'pet_lover', title: 'Pet Lover (Have/Want Pets)', desc: 'Comfortable living with dogs or cats' },
        { id: 'no_pets', title: 'No Pets Preferred', desc: 'Allergic or prefer a strictly pet-free flat' },
      ]
    }
  ];

  const handleSelectOption = (questionId, optionId) => {
    const updated = { ...answers, [questionId]: optionId };
    setAnswers(updated);

    if (currentStep < questions.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setShowResult(true);
    }
  };

  const handleReset = () => {
    setAnswers({
      sleep: null,
      food: null,
      clean: null,
      guests: null,
      work: null,
      pets: null,
    });
    setCurrentStep(0);
    setShowResult(false);
  };

  // Sample matched flatmate result
  const matchedFlatmate = {
    name: 'Rohan Verma',
    city: 'Whitefield, Bengaluru',
    budget: '₹14,000 / month',
    score: 94,
    headline: 'Software Engineer at Cisco • 2BHK Flatmate Search',
    greenFlags: [
      'Identical sleep schedule (Quiet hours respected)',
      'Both agree on weekly maid cleaning routine',
      'Non-smoker and respectful of privacy',
      'Shared kitchen expectations matched 100%'
    ],
    watchout: 'Rohan occasionally hosts a college friend on Saturday evenings with prior notice.',
    phone: '+91 9811002233'
  };

  const currentQ = questions[currentStep];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-purple-100 dark:bg-purple-950/60 text-purple-800 dark:text-purple-300 text-xs font-black">
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI-Powered Lifestyle Compatibility Engine</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
            60-Second Roommate Matchmaker Quiz
          </h1>
          <p className="text-sm text-slate-500 max-w-lg mx-auto">
            Avoid flatmate disputes before signing a lease. Match based on sleeping hours, diet, cleaning habits, and lifestyle routines.
          </p>
        </div>

        {/* Progress Bar */}
        {!showResult && (
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-bold text-slate-500">
              <span>Question {currentStep + 1} of {questions.length}</span>
              <span>{Math.round(((currentStep + 1) / questions.length) * 100)}% Completed</span>
            </div>
            <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-purple-500 via-sky-500 to-indigo-600 transition-all duration-300"
                style={{ width: `${((currentStep + 1) / questions.length) * 100}%` }}
              />
            </div>
          </div>
        )}

        {/* Question Card Deck */}
        {!showResult ? (
          <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-xl border border-sky-100 dark:border-slate-800 p-6 sm:p-10 space-y-6 animate-in fade-in duration-200">
            <div className="space-y-1">
              <div className="w-10 h-10 rounded-2xl bg-purple-100 dark:bg-purple-950/60 text-purple-600 flex items-center justify-center mb-3">
                <currentQ.icon className="w-5 h-5" />
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
                {currentQ.title}
              </h2>
              <p className="text-xs text-slate-400">
                {currentQ.subtitle}
              </p>
            </div>

            <div className="space-y-3">
              {currentQ.options.map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => handleSelectOption(currentQ.id, opt.id)}
                  className={`w-full p-4 rounded-2xl border text-left transition flex items-center justify-between cursor-pointer group ${
                    answers[currentQ.id] === opt.id
                      ? 'border-purple-500 bg-purple-50/50 dark:bg-purple-950/30 ring-2 ring-purple-400'
                      : 'border-slate-200 dark:border-slate-800 hover:border-purple-300 hover:bg-slate-50 dark:hover:bg-slate-800/40'
                  }`}
                >
                  <div className="space-y-0.5">
                    <strong className="text-sm font-black text-slate-900 dark:text-white block group-hover:text-purple-600">
                      {opt.title}
                    </strong>
                    <span className="text-xs text-slate-500 dark:text-slate-400 block">
                      {opt.desc}
                    </span>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-purple-600 shrink-0" />
                </button>
              ))}
            </div>

            {currentStep > 0 && (
              <button
                onClick={() => setCurrentStep(currentStep - 1)}
                className="text-xs font-bold text-slate-400 hover:text-slate-600 transition"
              >
                ← Back to previous question
              </button>
            )}
          </div>
        ) : (
          /* Match Results View */
          <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-xl border border-sky-100 dark:border-slate-800 p-6 sm:p-10 space-y-6 animate-in zoom-in-95 duration-300">
            
            {/* Score Ring */}
            <div className="text-center space-y-2 pb-6 border-b border-slate-100 dark:border-slate-800">
              <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-tr from-emerald-400 to-teal-500 text-white font-black text-3xl shadow-lg ring-8 ring-emerald-100 dark:ring-emerald-950/60 mb-2">
                {matchedFlatmate.score}%
              </div>
              <h2 className="text-2xl font-black text-slate-900 dark:text-white">
                Exceptional Lifestyle Compatibility!
              </h2>
              <p className="text-xs text-slate-500 max-w-md mx-auto">
                Based on your sleeping hours, food preferences, and cleanliness criteria, here is your highest compatible flatmate.
              </p>
            </div>

            {/* Matched Profile Card */}
            <div className="p-5 rounded-2xl bg-gradient-to-r from-purple-50 to-indigo-50 dark:from-slate-800/60 dark:to-purple-950/30 border border-purple-200 dark:border-purple-900/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-[10px] font-black uppercase text-purple-600 dark:text-purple-400 tracking-wider block">
                  Top Recommended Roommate
                </span>
                <h3 className="text-lg font-black text-slate-900 dark:text-white">
                  {matchedFlatmate.name}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  {matchedFlatmate.headline} • <strong className="text-purple-600">{matchedFlatmate.city}</strong>
                </p>
              </div>

              <div className="text-left sm:text-right">
                <span className="text-base font-black text-slate-900 dark:text-white block">
                  {matchedFlatmate.budget}
                </span>
                <span className="text-[10px] text-slate-400">Target Rent Share</span>
              </div>
            </div>

            {/* Green Flags (Alignment) */}
            <div className="space-y-2">
              <span className="text-xs font-black uppercase tracking-wider text-slate-400 block">
                Why You Two Are Compatible (Green Flags):
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                {matchedFlatmate.greenFlags.map((flag, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900/60 text-emerald-900 dark:text-emerald-200 flex items-center space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>{flag}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Watchout / Discussion Point */}
            <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/60 text-xs text-amber-900 dark:text-amber-200 space-y-1">
              <strong className="block font-black">💡 Fair Living Alignment Note:</strong>
              <p className="text-[11px] text-amber-800 dark:text-amber-300">
                {matchedFlatmate.watchout} Use our built-in Roommate Legal Deed to establish guest rules upfront.
              </p>
            </div>

            {/* Action Bar */}
            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <button
                onClick={handleReset}
                className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 text-xs font-bold flex items-center justify-center space-x-1.5 transition cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Retake Quiz</span>
              </button>

              <div className="flex items-center space-x-2">
                <Link
                  to="/agreement"
                  className="px-4 py-2.5 rounded-xl border border-purple-200 text-purple-700 dark:text-purple-300 hover:bg-purple-50 text-xs font-black transition"
                >
                  Create Legal Deed
                </Link>
                <a
                  href={`https://api.whatsapp.com/send?phone=919811002233&text=${encodeURIComponent(`Hi ${matchedFlatmate.name}! I matched with your flatmate profile with a 94% Compatibility Score on HiSoft. Would love to discuss sharing the flat in ${matchedFlatmate.city}!`)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-black text-xs shadow-md flex items-center space-x-1.5 transition"
                >
                  <Smartphone className="w-3.5 h-3.5" />
                  <span>Connect on WhatsApp</span>
                </a>
              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
