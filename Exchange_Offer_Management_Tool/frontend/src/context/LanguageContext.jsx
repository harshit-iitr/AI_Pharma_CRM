import React, { createContext, useContext, useState, useEffect } from 'react';

const translations = {
  en: {
    explore: 'Explore',
    trainExchange: 'Train Exchange',
    rooms: 'Rooms',
    hostels: 'Hostels',
    pgs: 'PGs',
    flatmates: 'Flatmates',
    splitCalculator: 'Split Calculator',
    rentalDeed: 'Rental Deed',
    pnrStatus: 'PNR Status',
    parcelShare: 'Parcel Share',
    leaderboard: 'Leaderboard',
    voiceSearch: 'Voice Search',
    travelSafety: 'Safety & SOS',
    foodShare: 'Food & Chai Pool',
    roommateQuiz: 'Roommate Quiz',
    roomInventory: 'Room Inventory',
    itemSharing: 'Tool Library',
    storyCard: 'Share Story Card',
    safetyCenter: 'Safety & Guidelines',
    postOffer: 'Post Offer',
    login: 'Log In',
    joinFree: 'Join Free',
    dashboard: 'Dashboard',
    adminConsole: 'Admin Console',
    searchTrainPlaceholder: 'Search by train number, name, or station...',
    ttePass: 'TTE Swap Pass',
    chatPassenger: 'Chat with Passenger',
    rateSwapper: 'Rate Swapper',
    requestSwap: 'Request Berth Swap',
    railwayDisclaimerTitle: 'Indian Railways Mutual Exchange Compliance (Section 53)',
    railwayDisclaimerText: 'Voluntary seat adjustment is legally recognized for passenger convenience during journey. Commercial resale of train tickets is strictly prohibited under Railways Act 1989.',
    rentCalculatorTitle: 'Roommate Rent & Utility Split Calculator',
    equalSplit: 'Equal Split',
    masterBedSplit: 'Master Bed Split',
    copyWhatsapp: 'Copy WhatsApp Summary',
    downloadPassPng: 'Download Pass (PNG)',
    shareWhatsapp: 'Share on WhatsApp',
    visualCoachMap: 'Interactive 72-Seat Coach Map',
    bay: 'Bay',
    berth: 'Berth',
    lowerBerth: 'Lower Berth (LB)',
    middleBerth: 'Middle Berth (MB)',
    upperBerth: 'Upper Berth (UB)',
    sideLower: 'Side Lower (SL)',
    sideUpper: 'Side Upper (SU)',
    verifiedPassenger: 'Verified Passenger',
    notifications: 'Notifications',
    markAllRead: 'Mark all read',
    noNotifications: 'No recent notifications',
  },
  hi: {
    explore: 'Explore',
    trainExchange: 'Train Seat Exchange',
    rooms: 'Rooms',
    hostels: 'Hostels',
    pgs: 'PGs',
    flatmates: 'Flatmates',
    splitCalculator: 'Rent Split Calculator',
    rentalDeed: 'Rental Agreement Deed',
    pnrStatus: 'PNR Status Tracker',
    parcelShare: 'Luggage & Parcel Share',
    leaderboard: 'Leaderboard',
    voiceSearch: 'Voice Search',
    travelSafety: 'Safety & SOS',
    foodShare: 'Food & Chai Pool',
    roommateQuiz: 'Roommate Match Quiz',
    roomInventory: 'Room Inventory Audit',
    itemSharing: 'Community Tool Library',
    storyCard: 'Story Card (Share)',
    safetyCenter: 'Safety Guidelines',
    postOffer: 'Post Offer',
    login: 'Log In',
    joinFree: 'Create Account',
    dashboard: 'Dashboard',
    adminConsole: 'Admin Console',
    searchTrainPlaceholder: 'Search by train number, name, or station...',
    ttePass: 'TTE Swap Pass',
    chatPassenger: 'Chat with Passenger',
    rateSwapper: 'Rate Swapper',
    requestSwap: 'Request Berth Swap',
    railwayDisclaimerTitle: 'Indian Railways Mutual Exchange Compliance (Section 53)',
    railwayDisclaimerText: 'Voluntary seat adjustment is legally recognized for passenger convenience during journey. Commercial resale of train tickets is strictly prohibited under Railways Act 1989.',
    rentCalculatorTitle: 'Roommate Rent & Utility Split Calculator',
    equalSplit: 'Equal Split',
    masterBedSplit: 'Master Bed Split',
    copyWhatsapp: 'Copy WhatsApp Summary',
    downloadPassPng: 'Download Pass (PNG)',
    shareWhatsapp: 'Share on WhatsApp',
    visualCoachMap: 'Interactive 72-Seat Coach Map',
    bay: 'Bay',
    berth: 'Berth',
    lowerBerth: 'Lower Berth (LB)',
    middleBerth: 'Middle Berth (MB)',
    upperBerth: 'Upper Berth (UB)',
    sideLower: 'Side Lower (SL)',
    sideUpper: 'Side Upper (SU)',
    verifiedPassenger: 'Verified Passenger',
    notifications: 'Notifications',
    markAllRead: 'Mark all read',
    noNotifications: 'No recent notifications',
  },
};

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    return localStorage.getItem('app_lang') || 'en';
  });

  useEffect(() => {
    localStorage.setItem('app_lang', lang);
  }, [lang]);

  const toggleLang = () => {
    setLang((prev) => (prev === 'en' ? 'hi' : 'en'));
  };

  const t = (key) => {
    return translations[lang]?.[key] || translations.en[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ lang, toggleLang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
