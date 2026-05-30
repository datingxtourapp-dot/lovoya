import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Heart, Plane, Compass, Globe, Users, Star, MapPin, CheckCircle, 
  Sparkles, MessageSquare, ChevronLeft, ChevronRight, Bookmark, 
  ShieldCheck, AlertCircle, Calendar, Plus, RefreshCw, Send, 
  UserCheck, Award, ThumbsUp, Edit3, Image, ThumbsDown, Zap, 
  Clock, Compass as CompassIcon, FileText, Check, Pocket
} from 'lucide-react';

// ==========================================
// PRESETS & MOCK DATABASES
// ==========================================

const SAMPLE_TRAVEL_DISCOVERIES = [
  {
    id: 'td1',
    name: 'Carlos Ruiz',
    age: 29,
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80',
    cover: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=800&q=80',
    city: 'Barcelona, Spain',
    status: 'Currently in Lisbon, Portugal',
    trustScore: 97,
    trustLevel: 'Highly Verified Travel Partner',
    travelStyle: 'Cultural Explorer & Food Traveler',
    favDestination: 'Oaxaca, Mexico',
    dreamDestination: 'Kyoto, Japan',
    budget: 'Moderate Boutique Splits',
    pace: 'Moderate & Immersive',
    sleep: 'Early Riser / Sunset fan',
    planning: 'Flexible No-RUSH',
    upcomingDestination: 'Tokyo & Kyoto, Japan',
    upcomingDates: 'Oct 12 - Oct 28, 2026',
    upcomingGroupSize: 2,
    upcomingOpenSpots: 1,
    travelCompatibility: 94,
    compatibilityBreakdown: "Shared focus on indie food pathways and slow-tempo photographic strolls makes Carlos a high-harmony match for your Kyoto trail.",
    reviews: [
      { text: "Great planner and incredible navigator!", author: "Sarah M." },
      { text: "Super respectful and brought excellent vintage playlist!", author: "Jared K." }
    ],
    timeline: [
      { year: '2025', desc: 'Backpacked through Vietnam (Mu Cang Chai Rice Terraces)' },
      { year: '2024', desc: 'Completed the Salkantay Trek in Peru' }
    ]
  },
  {
    id: 'td2',
    name: 'Elena Rostova',
    age: 26,
    avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=80',
    cover: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=80',
    city: 'Berlin, Germany',
    status: 'Traveling This Month',
    trustScore: 99,
    trustLevel: 'Platinum Elite Guide',
    travelStyle: 'Adventure Seeker & Backpacker',
    favDestination: 'Lofoten Islands, Norway',
    dreamDestination: 'Patagonia, Chile',
    budget: 'Minimalist / Eco-Camp Splits',
    pace: 'Fast-Paced Trailblazer',
    sleep: 'Night owl & alpine stars fan',
    planning: 'Highly Spontaneous / On-fly',
    upcomingDestination: 'Torres del Paine, Chile',
    upcomingDates: 'Dec 4 - Dec 20, 2026',
    upcomingGroupSize: 4,
    upcomingOpenSpots: 2,
    travelCompatibility: 88,
    compatibilityBreakdown: "Matches your mountain enthusiasm beautifully, though Elena prefers camping and early alpine departures. Alignment on adventure remains stellar.",
    reviews: [
      { text: "Very reliable and highly skilled in rough trails.", author: "Dominic L." },
      { text: "Keeps energy high even during heavy rain hikes!", author: "Clara S." }
    ],
    timeline: [
      { year: '2025', desc: 'Climbed Mount Blanc peak' },
      { year: '2024', desc: 'Solo camp exploration in Patagonia' }
    ]
  },
  {
    id: 'td3',
    name: 'Kenji Sato',
    age: 31,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
    cover: 'https://images.unsplash.com/photo-1473116763269-255ea7604bb6?auto=format&fit=crop&w=800&q=80',
    city: 'Kyoto, Japan',
    status: 'Ready for Weekend Adventures',
    trustScore: 98,
    trustLevel: 'Super-verified Local Pilot',
    travelStyle: 'Luxury Traveler & Wellness Explorer',
    favDestination: 'Maldives',
    dreamDestination: 'Amalfi Coast, Italy',
    budget: 'Luxury / Spontaneous Splurges',
    pace: 'Slow & Leisurely Cozy',
    sleep: 'Balanced Sleep Schedule',
    planning: 'Meticulous / Curated reservations',
    upcomingDestination: 'Amalfi Coast, Italy',
    upcomingDates: 'Jun 2 - Jun 10, 2026',
    upcomingGroupSize: 2,
    upcomingOpenSpots: 1,
    travelCompatibility: 91,
    compatibilityBreakdown: "Kenji enjoys top-tier culinary dining and scenic roadsters. Highly suitable for couples focused on al-fresco leisure.",
    reviews: [
      { text: "Friendly and highly respectful. Best guide for quiet bistros.", author: "Takahiro U." },
      { text: "Understands secret tea spots. True gentleman traveler.", author: "Isabella V." }
    ],
    timeline: [
      { year: '2025', desc: 'Ryokan and hot spring retreat guide' },
      { year: '2024', desc: 'Sailing cruise around Adriatic Croatia' }
    ]
  }
];

const SAMPLE_DATING_DISCOVERIES = [
  {
    id: 'dd1',
    name: 'Maya Chen',
    age: 26,
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80',
    cover: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=800&q=80',
    city: 'Vancouver, Canada',
    status: 'Currently in Kyoto',
    trustScore: 98,
    relationshipIntent: 'Travel Romance & Serious Connection',
    lookingFor: 'A creative, adventure partner to split espresso and sunset walks.',
    personalityType: 'Ambivert / Creative Thinker',
    loveLanguage: 'Quality Time & Shared Coffee Trails',
    lifestyle: 'Eco-conscious design, analogue cameras, quiet cafes',
    values: 'Human warmth, mutual support, radical curiosity',
    interests: ['Photography', 'Indie Vinyl', 'Hiking', 'Haiku Writing'],
    chemistry: {
      adventure: 95,
      romantic: 98,
      conversation: 92,
      lifestyle: 90,
      travel: 96
    },
    prompts: [
      { q: "Our perfect weekend looks like...", a: "Waking up at 5am for a cold breeze rooftop, shooting 35mm film, and searching for the absolute best hidden noodle spot." },
      { q: "The most spontaneous thing I have done...", a: "Bought a one-way ticket to Osaka with only a small carry-on backpack and a paperback novel." }
    ],
    photos: [
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80',
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80',
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=400&q=80'
    ]
  },
  {
    id: 'dd2',
    name: 'Liam Vance',
    age: 28,
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80',
    cover: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80',
    city: 'Denver, USA',
    status: 'Planning Patagonia Ascent',
    trustScore: 96,
    relationshipIntent: 'Serious Connection & Friendship First',
    lookingFor: 'An athletic soul to split mountain gear and hot cocoa under stars.',
    personalityType: 'Extrovert / High-Endurance Idealist',
    loveLanguage: 'Acts of Service & Scaling Cliffs',
    lifestyle: 'Altitudes, wilderness guides, heavy boots, local microbrews',
    values: 'Truth, clean air, persistence, trust-falls',
    interests: ['Trekking', 'Geology', 'Stargazing', 'Camping Cooking'],
    chemistry: {
      adventure: 98,
      romantic: 85,
      conversation: 90,
      lifestyle: 88,
      travel: 94
    },
    prompts: [
      { q: "My biggest travel failure...", a: "Dropping my stove regulator on day 3 of a mountain storm. We ate cold peanut butter for 48 hours but laughed non-stop." },
      { q: "A dream connection looks like...", a: "Two pairs of dirty hiking boots parked outside a cozy highlands dome lodge while woodsmoke curls." }
    ],
    photos: [
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80',
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80',
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80'
    ]
  },
  {
    id: 'dd3',
    name: 'Sienna Ross',
    age: 27,
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
    cover: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80',
    city: 'Sydney, Australia',
    status: 'Looking for Weekend Adventures',
    trustScore: 95,
    relationshipIntent: 'Casual Dating & Open to Exploring',
    lookingFor: 'An open-minded explorer to cruise local coastal roads and eat seaside.',
    personalityType: 'Spontaneous / Free-Spirited Rebel',
    loveLanguage: 'Words of Affirmation & Sudden detours',
    lifestyle: 'Beach shacks, retro records, vintage mopeds, sunset cider',
    values: 'No-schedules, deep laughter, zero maps, direct vibes',
    interests: ['Surfing', 'Acoustic Guitar', 'Boutique Cafes', 'Ocean Swimming'],
    chemistry: {
      adventure: 92,
      romantic: 95,
      conversation: 96,
      lifestyle: 91,
      travel: 90
    },
    prompts: [
      { q: "Most spontaneous thing done...", a: "Took a late-night ferry with zero hotel booked, slept in a beach hammock, and met three master fishermen who fed us sea urchins." },
      { q: "In dating, I prioritize...", a: "Someone who doesn't panic when we miss a turn or take the wrong highway exit." }
    ],
    photos: [
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=400&q=80',
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80'
    ]
  }
];

export default function LovoyaProfileSystem() {
  // ==========================================
  // PROFILE STATE (User's personal living identity)
  // ==========================================
  const [profile, setProfile] = useState({
    name: 'Sophia Romero',
    age: 27,
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
    cover: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
    city: 'Rome, Italy',
    status: 'Remote Working in Thailand',
    trustScore: 98,
    trustLevel: 'Solid Platinum Elite',
    mode: 'balanced' as 'travel' | 'dating' | 'balanced',
    
    // Travel Identity Attributes
    travelStyle: 'Digital Nomad & Cultural Explorer',
    favDestination: 'Kyoto, Japan',
    dreamDestination: 'Patagonia Peaks',
    travelLevel: 'Gold Nomad Tier',
    countriesVisited: 14,
    tripsCompleted: 23,
    upcomingTripsCount: 2,
    
    // Travel Compatibility Metrics
    budgetStyle: 'Balanced Boutique Spender',
    travelPace: 'Moderate / Immersive',
    sleepSchedule: 'Early Bird / Solar',
    foodPreferences: 'Street Food Sweeps & Fine Al-Fresco',
    communicationStyle: 'Direct & Collaborative',
    planningStyle: 'Flexible Framework (No Stiff Schedules)',
    socialEnergy: 'Selective Extrovert',
    adventureLevel: 'High (Enjoys peaks, mopeds, water taxi)',
    safetyPreferences: 'Highly Verified Escapes Only',

    // Dating Identity Attributes
    relationshipIntent: 'Travel Romance & Open to Connection',
    lookingFor: 'An authentic soul to map secret paths, share espresso, and write postcards.',
    personalityType: 'Ambivert / Highly Creative',
    loveLanguage: 'Quality Time & Spontaneous Journeys',
    lifestyle: 'Sunsets, local design journals, retro film, outdoor hikes',
    values: 'Mutual trust, creative freedom, shared exploration',
    interests: ['Travel Photography', 'Hidden Cafes', 'Deep Trails', 'Indie Vinyl'],

    // Prompt responses
    prompts: [
      { q: "Our perfect weekend looks like...", a: "Renting a vintage Vespa to map coastal cliffs, buying fresh peaches, and getting lost in an alley without mapping software." },
      { q: "The most spontaneous thing I've done...", a: "Boarded a train in Chiang Mai with zero guestroom booked. Ended up staying at an organic orchid mountain farm." }
    ],

    // Memory timeline
    timeline: [
      { year: 'APR 2026', desc: 'Rented an old scooter to map the Amalfi Coast' },
      { year: 'NOV 2025', desc: 'Sipped espresso in digital nomad collectives in Chiang Mai' },
      { year: 'JUN 2025', desc: 'Hiked mountain summits near Chamonix' },
      { year: 'FEB 2025', desc: 'Joined a culinary retreat and street market crawl in Bangkok' }
    ],

    // Travel reviews left by others
    reviews: [
      { text: "Phenomenal organizer! Very respectful of budget splits and brings an amazing camera vibe.", author: "Marcus G." },
      { text: "Super friendly, spontaneous, and has a fantastic sense of local adventure routes.", author: "Clara D." }
    ]
  });

  // Editor Modal
  const [showEditor, setShowEditor] = useState(false);
  const [editedName, setEditedName] = useState(profile.name);
  const [editedAge, setEditedAge] = useState(profile.age);
  const [editedCity, setEditedCity] = useState(profile.city);
  const [editedStatus, setEditedStatus] = useState(profile.status);
  const [editedIntent, setEditedIntent] = useState(profile.relationshipIntent);
  const [editedStyle, setEditedStyle] = useState(profile.travelStyle);

  // ==========================================
  // DISCOVERY ENGINE STATE
  // ==========================================
  const [discoveryTab, setDiscoveryTab] = useState<'travel' | 'dating' | 'experiences' | 'community'>('travel');
  const [travelIndex, setTravelIndex] = useState(0);
  const [datingIndex, setDatingIndex] = useState(0);
  
  // Custom Interaction POPUPS
  const [actionNotice, setActionNotice] = useState<string | null>(null);
  const [compatCheckResult, setCompatCheckResult] = useState<any | null>(null);
  const [itineraryPopup, setItineraryPopup] = useState<any | null>(null);

  // Auto save profile changes
  const saveProfileData = () => {
    setProfile(p => ({
      ...p,
      name: editedName,
      age: editedAge,
      city: editedCity,
      status: editedStatus,
      relationshipIntent: editedIntent,
      travelStyle: editedStyle
    }));
    setShowEditor(false);
    triggerNotice("Profile living identity updated successfully!");
  };

  const triggerNotice = (msg: string) => {
    setActionNotice(msg);
    setTimeout(() => setActionNotice(null), 3500);
  };

  // Switch Active Modes (transforms layout visually)
  const handleModeSwitch = (mode: 'travel' | 'dating' | 'balanced') => {
    setProfile(prev => ({ ...prev, mode }));
    triggerNotice(`Identity transformed to ${mode.toUpperCase()} MODE! Visuals & matching actions updated.`);
  };

  // Custom Chemistry check modal builder
  const handleCompatibilityCheck = (partner: any) => {
    const userScore = profile.mode === 'travel' ? 95 : 91;
    setCompatCheckResult({
      partnerName: partner.name,
      overall: Math.floor((userScore + partner.trustScore) / 2),
      details: `Your adventure vectors alignment is exceptional. ${profile.name} loves spontaneous travel paced at ${profile.travelPace} which matches ${partner.name}'s rhythm perfectly. Friction rating is minimal (less than 6%).`
    });
  };

  // Custom Itinerary popup builder
  const handleTravelTogether = (partner: any) => {
    setItineraryPopup({
      partner: partner,
      title: `Lovoya Gate Approved Pass: ${partner.upcomingDestination}`,
      dates: partner.upcomingDates,
      spots: partner.upcomingOpenSpots,
      group: partner.upcomingGroupSize
    });
  };

  const currentTravelMatch = SAMPLE_TRAVEL_DISCOVERIES[travelIndex] || SAMPLE_TRAVEL_DISCOVERIES[0];
  const currentDatingMatch = SAMPLE_DATING_DISCOVERIES[datingIndex] || SAMPLE_DATING_DISCOVERIES[0];

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-12" id="profile-satellite-system">
      
      {/* Title block */}
      <div className="text-center md:pb-4">
        <span className="text-clay font-mono text-xs tracking-widest uppercase block mb-1">LOVOYA SYSTEM HUB</span>
        <h1 className="font-serif text-4xl font-black text-stone-900 tracking-tight">Active Identity & Swipe Discovery</h1>
        <p className="font-cursive text-xl text-stone-600 mt-1">
          A living profile that adapts automatically to your intent, plus distinct mode-specific matching algorithms.
        </p>
      </div>

      {/* Grid containing Profile Page (left/center) and Swipe Deck (right) */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
        
        {/* ======================================================================
            LEFT COLUMN (LIVING PROFILE PAGE) - Col Span 8
            ====================================================================== */}
        <div className="xl:col-span-8 bg-white border border-stone-200 shadow-xl rounded-3xl overflow-hidden relative">
          
          {/* PROFILE COVER */}
          <div className="h-56 md:h-64 relative bg-stone-300 overflow-hidden">
            <img 
              src={profile.cover} 
              alt="Lovoya Cover" 
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/10 pointer-events-none" />
            
            {/* Quick edit banner action */}
            <button 
              onClick={() => setShowEditor(true)}
              className="absolute top-4 right-4 bg-white/90 hover:bg-white text-stone-900 font-mono text-[10px] tracking-wider uppercase px-3.5 py-1.5 rounded-lg flex items-center gap-1.5 shadow transition-all"
            >
              <Edit3 className="w-3.5 h-3.5 text-clay" /> Edit Info
            </button>
            
            {/* Verification & Trust badges inside cover header */}
            <div className="absolute top-4 left-4 flex flex-col gap-1.5">
              <div className="bg-emerald-900/90 text-emerald-100 px-3 py-1 rounded-full text-[10px] uppercase font-mono tracking-wider flex items-center gap-1.5 backdrop-blur-sm self-start">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-300" />
                <span>Identity & Photo Verified</span>
              </div>
              <div className="bg-amber-900/95 text-amber-100 px-3 py-1 rounded-full text-[10px] uppercase font-mono tracking-wider flex items-center gap-1.5 backdrop-blur-sm self-start">
                <Award className="w-3.5 h-3.5 text-amber-300 animate-spin" style={{ animationDuration: '30s' }} />
                <span>{profile.trustLevel}</span>
              </div>
            </div>
          </div>

          {/* PROFILE HEADER PANEL */}
          <div className="px-6 md:px-8 pb-6 relative">
            <div className="flex flex-col md:flex-row md:items-end justify-between -mt-16 md:-mt-20 mb-6 gap-4">
              
              <div className="flex flex-col md:flex-row items-center md:items-end gap-4 text-center md:text-left">
                {/* Profile Pic frame */}
                <div className="w-32 h-32 md:w-36 md:h-36 rounded-full border-4 border-white shadow-xl overflow-hidden bg-stone-100 relative group">
                  <img 
                    src={profile.avatar} 
                    alt={profile.name} 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all cursor-pointer">
                    <Image className="w-6 h-6 text-white" />
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center justify-center md:justify-start gap-2">
                    <h2 className="font-serif text-2xl md:text-3xl font-black text-stone-900 leading-none">{profile.name}</h2>
                    <span className="font-sans text-xl text-stone-500 font-medium">({profile.age})</span>
                    <span className="text-xl text-emerald-500" title="Officially Vetted Matcher">🏆</span>
                  </div>
                  
                  <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-2 text-xs text-neutral-500">
                    <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-clay shrink-0" /> {profile.city}</span>
                    <span>•</span>
                    <span className="font-semibold text-clay bg-clay/5 px-2 py-0.5 rounded-md font-mono text-[10px] uppercase">
                      ⚓ SYSTEM STATUS: {profile.status}
                    </span>
                  </div>
                </div>
              </div>

              {/* Mode Badges Pillar */}
              <div className="flex flex-col items-center md:items-end gap-1 shrink-0">
                <span className="text-[9px] font-mono tracking-widest text-[#aa9570] uppercase">CURRENT SOCIAL ALIGNMENT</span>
                <div className="flex items-center gap-1 bg-stone-100 p-1 rounded-xl border border-stone-200">
                  <span className={`px-3 py-1 rounded-lg text-[10px] font-bold font-mono uppercase leading-none transition-all ${
                    profile.mode === 'travel' ? 'bg-indigo-600 text-white shadow' : 'text-neutral-500'
                  }`}>Travel Mode</span>
                  <span className={`px-3 py-1 rounded-lg text-[10px] font-bold font-mono uppercase leading-none transition-all ${
                    profile.mode === 'dating' ? 'bg-rose-600 text-white shadow' : 'text-neutral-500'
                  }`}>Dating Mode</span>
                  <span className={`px-3 py-1 rounded-lg text-[10px] font-bold font-mono uppercase leading-none transition-all ${
                    profile.mode === 'balanced' ? 'bg-stone-900 text-white shadow' : 'text-neutral-500'
                  }`}>Balanced Mode</span>
                </div>
              </div>

            </div>

            {/* MODE SWITCHER DECK */}
            <div className="border-t border-b border-dashed border-stone-200/80 py-4 mb-6">
              <span className="block text-center text-[10px] font-mono tracking-widest uppercase text-stone-400 mb-3">
                🚨 TAP BELOW TO TRANSFORM INTENT CORE & LAYOUT ARCHITECTURE
              </span>
              <div className="grid grid-cols-3 gap-2">
                <button
                  onClick={() => handleModeSwitch('travel')}
                  className={`p-3 rounded-2xl border text-center transition-all cursor-pointer ${
                    profile.mode === 'travel'
                      ? 'bg-indigo-50 border-indigo-300 text-indigo-900 ring-2 ring-indigo-600/10'
                      : 'bg-white border-stone-200 hover:bg-stone-50 text-neutral-600'
                  }`}
                >
                  <Plane className={`w-5 h-5 mx-auto mb-1.5 ${profile.mode === 'travel' ? 'text-indigo-600 animate-bounce' : 'text-neutral-400'}`} />
                  <span className="text-xs font-bold font-mono uppercase block">Travel Mode</span>
                  <span className="text-[9px] text-[#aa9570] block mt-0.5">Focus: Trips & History</span>
                </button>

                <button
                  onClick={() => handleModeSwitch('dating')}
                  className={`p-3 rounded-2xl border text-center transition-all cursor-pointer ${
                    profile.mode === 'dating'
                      ? 'bg-rose-50 border-rose-300 text-rose-900 ring-2 ring-rose-600/10'
                      : 'bg-white border-stone-200 hover:bg-stone-50 text-neutral-600'
                  }`}
                >
                  <Heart className={`w-5 h-5 mx-auto mb-1.5 ${profile.mode === 'dating' ? 'text-rose-600 animate-pulse' : 'text-neutral-400'}`} />
                  <span className="text-xs font-bold font-mono uppercase block">Dating Mode</span>
                  <span className="text-[9px] text-[#aa9570] block mt-0.5">Focus: Chemistry & Bio</span>
                </button>

                <button
                  onClick={() => handleModeSwitch('balanced')}
                  className={`p-3 rounded-2xl border text-center transition-all cursor-pointer ${
                    profile.mode === 'balanced'
                      ? 'bg-[#faf6f0] border-amber-300 text-[#543b17] ring-2 ring-amber-600/10'
                      : 'bg-white border-stone-200 hover:bg-stone-50 text-neutral-600'
                  }`}
                >
                  <Users className="w-5 h-5 mx-auto mb-1.5 text-amber-600" />
                  <span className="text-xs font-bold font-mono uppercase block">Balanced Mode</span>
                  <span className="text-[9px] text-[#aa9570] block mt-0.5">Focus: Combined split</span>
                </button>
              </div>
            </div>

            {/* ACTION TRIGGERS IN BULLET HEAD */}
            <div className="flex flex-wrap items-center justify-between gap-3 bg-stone-50/50 p-4 border border-stone-200/40 rounded-2xl mb-8">
              <span className="text-xs text-stone-600 font-mono">
                ⚡ Mode active is: <strong className="text-stone-900 uppercase font-bold">{profile.mode}</strong>
              </span>
              
              {/* Profile specific buttons per mode */}
              <div className="flex flex-wrap gap-2">
                {profile.mode === 'travel' && (
                  <>
                    <button onClick={() => triggerNotice(`Trip proposal invite sent to ${profile.name}`)} className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-mono font-bold px-3 py-1.5 rounded-lg cursor-pointer">Invite to Trip</button>
                    <button onClick={() => triggerNotice("Successfully joined upcoming trip as co-pilot!")} className="bg-white border border-stone-250 hover:bg-stone-100 text-stone-800 text-xs font-mono font-bold px-3 py-1.5 rounded-lg cursor-pointer">Join Upcoming Trip</button>
                    <button onClick={() => triggerNotice("Duo travel match confirmed! Check in Hangar")} className="bg-stone-900 text-white hover:bg-neutral-800 text-xs font-mono font-bold px-3 py-1.5 rounded-lg cursor-pointer">Travel Together</button>
                  </>
                )}
                {profile.mode === 'dating' && (
                  <>
                    <button onClick={() => triggerNotice(`Heart sent to ${profile.name}! 💝`)} className="bg-rose-600 hover:bg-rose-700 text-white text-xs font-mono font-bold px-3 py-1.5 rounded-lg flex items-center gap-1 cursor-pointer">
                      <Heart className="w-3.5 h-3.5 fill-white" /> Like Profile
                    </button>
                    <button onClick={() => triggerNotice(`Vibe Check request delivered to ${profile.name}`)} className="bg-stone-850 hover:bg-neutral-800 text-white text-xs font-mono font-bold px-3 py-1.5 rounded-lg cursor-pointer">Send Interest</button>
                    <button onClick={() => handleCompatibilityCheck({ name: profile.name, trustScore: profile.trustScore })} className="bg-white border border-stone-250 text-stone-800 hover:bg-stone-100 text-xs font-mono font-bold px-3 py-1.5 rounded-lg cursor-pointer">Compatibility Check</button>
                    <button onClick={() => triggerNotice("Opening custom Date-Planner calendar booking...")} className="bg-amber-600 text-white hover:bg-amber-700 text-xs font-mono font-semibold px-3 py-1.5 rounded-lg cursor-pointer">Plan Date</button>
                  </>
                )}
                {profile.mode === 'balanced' && (
                  <>
                    <button onClick={() => triggerNotice("Message box live connection!")} className="bg-stone-900 hover:bg-neutral-800 text-white text-xs font-mono font-bold px-3 py-1.5 rounded-lg cursor-pointer flex items-center gap-1"><MessageSquare className="w-3 h-3" /> Message</button>
                    <button onClick={() => triggerNotice("Invite sent for Venice gondola experience!")} className="bg-[#aa9570] text-stone-900 hover:bg-amber-100 text-xs font-mono font-bold px-3 py-1.5 rounded-lg cursor-pointer">Invite to Experience</button>
                    <button onClick={() => triggerNotice("Co-pilot logistics requested!")} className="bg-white border text-stone-800 hover:bg-stone-50 text-xs font-mono font-bold px-3 py-1.5 rounded-lg cursor-pointer">Travel Together</button>
                  </>
                )}
              </div>
            </div>

            {/* ==========================================================
                DYNAMIC LAYOUT SWITCHING RENDERERS
                ========================================================== */}
            <AnimatePresence mode="wait">
              
              {/* A. TRAVEL MODE PROFILE TEMPLATE */}
              {profile.mode === 'travel' && (
                <motion.div
                  key="travel-mode-layout"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  className="space-y-8"
                >
                  
                  {/* TRAVEL SNAPSHOT */}
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                    <div className="md:col-span-4 bg-indigo-50/50 border border-indigo-100 p-5 rounded-2xl space-y-4">
                      <h4 className="font-serif text-lg font-bold text-indigo-950 flex items-center gap-1.5">
                        <Plane className="w-5 h-5 text-indigo-600" /> Travel Snapshot
                      </h4>
                      <div className="space-y-2.5 text-xs">
                        <div className="flex justify-between border-b pb-1.5">
                          <span className="text-indigo-700 font-mono uppercase text-[10px]">Countries Visited</span>
                          <span className="font-bold text-neutral-850">{profile.countriesVisited} Countries</span>
                        </div>
                        <div className="flex justify-between border-b pb-1.5">
                          <span className="text-indigo-700 font-mono uppercase text-[10px]">Trips Completed</span>
                          <span className="font-bold text-neutral-850">{profile.tripsCompleted} Trips</span>
                        </div>
                        <div className="flex justify-between border-b pb-1.5">
                          <span className="text-indigo-700 font-mono uppercase text-[10px]">Travel Tier</span>
                          <span className="font-bold text-neutral-850">{profile.travelLevel}</span>
                        </div>
                        <div className="flex justify-between border-b pb-1.5">
                          <span className="text-indigo-700 font-mono uppercase text-[10px]">Favorite Spot</span>
                          <span className="font-bold text-neutral-850 text-right">{profile.favDestination}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-indigo-700 font-mono uppercase text-[10px]">Dream Vista</span>
                          <span className="font-bold text-neutral-850">{profile.dreamDestination}</span>
                        </div>
                      </div>
                      <div className="pt-2">
                        <span className="text-[10px] font-mono uppercase font-bold text-indigo-900 block mb-1">TRAVEL STYLE</span>
                        <span className="inline-block bg-white border border-indigo-200 text-indigo-800 text-xs px-2.5 py-1 rounded-md font-semibold font-mono">
                          {profile.travelStyle}
                        </span>
                      </div>
                    </div>

                    {/* TRAVEL COMPATIBILITY PANEL */}
                    <div className="md:col-span-8 bg-stone-50 border border-stone-200/80 p-5 rounded-2xl">
                      <h4 className="font-serif text-lg font-bold text-stone-900 flex items-center gap-1.5 mb-4">
                        <CompassIcon className="w-5 h-5 text-indigo-700" /> Co-Pilot Compatibility matrix
                      </h4>
                      <p className="text-xs text-neutral-500 mb-4 leading-normal">
                        This matrix determines the logistical compatibility calculation when aligning flights or sharing accommodation grids.
                      </p>
                      
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-3.5">
                        <div className="bg-white p-3 rounded-xl border text-left">
                          <span className="text-[8px] font-mono text-stone-400 block uppercase">Budget Style</span>
                          <span className="text-xs font-semibold text-neutral-800 font-mono block mt-0.5">{profile.budgetStyle}</span>
                        </div>
                        <div className="bg-white p-3 rounded-xl border text-left">
                          <span className="text-[8px] font-mono text-stone-400 block uppercase">Travel Pace</span>
                          <span className="text-xs font-semibold text-neutral-800 font-mono block mt-0.5">{profile.travelPace}</span>
                        </div>
                        <div className="bg-white p-3 rounded-xl border text-left">
                          <span className="text-[8px] font-mono text-stone-400 block uppercase">Sleep Schedule</span>
                          <span className="text-xs font-semibold text-neutral-800 font-mono block mt-0.5">{profile.sleepSchedule}</span>
                        </div>
                        <div className="bg-white p-3 rounded-xl border text-left">
                          <span className="text-[8px] font-mono text-stone-400 block uppercase">Communication</span>
                          <span className="text-xs font-semibold text-neutral-800 font-mono block mt-0.5">{profile.communicationStyle}</span>
                        </div>
                        <div className="bg-white p-3 rounded-xl border text-left">
                          <span className="text-[8px] font-mono text-stone-400 block uppercase">Planning Depth</span>
                          <span className="text-xs font-semibold text-neutral-800 font-mono block mt-0.5">{profile.planningStyle}</span>
                        </div>
                        <div className="bg-white p-3 rounded-xl border text-left">
                          <span className="text-[8px] font-mono text-stone-400 block uppercase">Social Energy</span>
                          <span className="text-xs font-semibold text-neutral-800 font-mono block mt-0.5">{profile.socialEnergy}</span>
                        </div>
                        <div className="bg-white p-3 rounded-xl border text-left col-span-2 md:col-span-3 flex justify-between items-center bg-[#fdfcf7] border-amber-200">
                          <div>
                            <span className="text-[8px] font-mono text-stone-500 block uppercase">Safety & Security Level</span>
                            <span className="text-xs font-bold text-amber-900 font-mono block mt-0.5">{profile.safetyPreferences}</span>
                          </div>
                          <span className="text-xl">🛡️</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* ACTIVE UPCOMING TRIPS SECTION */}
                  <div className="space-y-4">
                    <div className="flex justify-between items-end">
                      <h4 className="font-serif text-xl font-bold text-neutral-800">Active Upcoming Trips</h4>
                      <span className="text-xs font-mono text-neutral-400">{profile.upcomingTripsCount} active routes scheduled</span>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Trip Card 1 */}
                      <div className="border border-stone-200 rounded-2xl bg-white p-5 hover:shadow-lg transition-all flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between items-start mb-3">
                            <span className="bg-indigo-100 text-indigo-900 text-[9px] font-bold font-mono tracking-wider px-2.5 py-0.5 rounded-full uppercase">
                              MAY 2026 ROADTRIP
                            </span>
                            <span className="text-xs font-mono text-neutral-500">2 Spots left</span>
                          </div>
                          <h5 className="font-serif text-lg font-bold text-stone-900">The Amalfi Sunset Explorer</h5>
                          <p className="text-xs text-neutral-500 mt-1 leading-normal">
                            Renting a vintage custom convertible to map small clifftop villages around Amalfi, Positano, and Sorrento gardens.
                          </p>
                          <div className="mt-4 pt-4 border-t border-dashed flex justify-between text-xs text-stone-600 font-mono">
                            <span>BUDGET: $2500 - $4000</span>
                            <span>PEOPLE: 4 max</span>
                          </div>
                        </div>

                        <button 
                          onClick={() => triggerNotice("Your request to join the Amalfi Route has been sent to Sophia!")}
                          className="mt-5 w-full bg-indigo-600 hover:bg-indigo-700 text-white font-mono text-xs font-bold py-2 rounded-xl cursor-pointer"
                        >
                          Join Trip
                        </button>
                      </div>

                      {/* Trip Card 2 */}
                      <div className="border border-stone-200 rounded-2xl bg-white p-5 hover:shadow-lg transition-all flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between items-start mb-3">
                            <span className="bg-amber-100 text-amber-900 text-[9px] font-bold font-mono tracking-wider px-2.5 py-0.5 rounded-full uppercase">
                              OCT 2026 COZY STAYS
                            </span>
                            <span className="text-xs font-mono text-neutral-500">1 Spot left</span>
                          </div>
                          <h5 className="font-serif text-lg font-bold text-stone-900">Kyoto Autumn Bamboo Strolls</h5>
                          <p className="text-xs text-neutral-500 mt-1 leading-normal">
                            Finding early morning paper-craft micro stores, staying at traditional moss garden onsen retreats, and tasting local soba.
                          </p>
                          <div className="mt-4 pt-4 border-t border-dashed flex justify-between text-xs text-stone-600 font-mono">
                            <span>BUDGET: Moderate Luxury</span>
                            <span>PEOPLE: 2 max</span>
                          </div>
                        </div>

                        <button 
                          onClick={() => triggerNotice("Your request to join the Kyoto Route has been sent to Sophia!")}
                          className="mt-5 w-full bg-indigo-600 hover:bg-indigo-700 text-white font-mono text-xs font-bold py-2 rounded-xl cursor-pointer"
                        >
                          Join Trip
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* TRAVEL TIMELINE */}
                  <div className="bg-stone-50 border border-stone-200 p-5 rounded-2xl">
                    <h4 className="font-serif text-lg font-bold text-neutral-900 mb-4 flex items-center gap-1.5">
                      <Clock className="w-5 h-5 text-indigo-600" /> Interactive Memories Timeline
                    </h4>
                    
                    <div className="relative border-l-2 border-dashed border-indigo-200 pl-6 ml-3 space-y-6">
                      {profile.timeline.map((item, idx) => (
                        <div key={idx} className="relative">
                          <span className="absolute -left-9 top-0.5 w-6 h-6 rounded-full bg-indigo-100 border-4 border-white flex items-center justify-center text-[8px] text-indigo-700 font-bold">✓</span>
                          <span className="block text-[10px] font-mono text-indigo-800 font-bold tracking-widest">{item.year}</span>
                          <p className="text-xs text-neutral-700 mt-0.5 leading-normal">{item.desc}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* TRAVEL CO-PILOT REVIEWS */}
                  <div className="space-y-3">
                    <h4 className="font-serif text-lg font-bold text-neutral-900">Vetted Travel Reviews</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {profile.reviews.map((rev, idx) => (
                        <div key={idx} className="p-4 bg-[#faf9f5] border rounded-xl relative">
                          <span className="absolute top-2.5 right-3 text-2xl text-stone-200">“</span>
                          <p className="text-xs text-neutral-600 leading-relaxed italic">&ldquo;{rev.text}&rdquo;</p>
                          <span className="block text-[10px] font-mono text-stone-400 text-right mt-2">— {rev.author}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                </motion.div>
              )}

              {/* B. DATING MODE PROFILE TEMPLATE */}
              {profile.mode === 'dating' && (
                <motion.div
                  key="dating-mode-layout"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  className="space-y-8"
                >
                  
                  {/* DATING HEADER & RELATIONSHIP INTENT */}
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                    <div className="md:col-span-5 bg-rose-50/50 border border-rose-100 p-5 rounded-2xl flex flex-col justify-between">
                      <div className="space-y-3">
                        <span className="text-[10px] font-mono text-rose-800 uppercase tracking-widest block">Relationship Preference</span>
                        <h4 className="font-serif text-xl font-bold text-rose-950 leading-tight">
                          {profile.relationshipIntent}
                        </h4>
                        <div className="pt-2">
                          <span className="text-[9px] font-mono text-stone-400 uppercase block mb-1">LOOKING FOR:</span>
                          <p className="text-xs text-rose-900 leading-relaxed italic">
                            &ldquo;{profile.lookingFor}&rdquo;
                          </p>
                        </div>
                      </div>

                      <div className="mt-4 pt-3 border-t border-rose-100 flex items-center justify-between text-xs font-mono text-rose-800">
                        <span>MATCH FOCUS: 💖</span>
                        <span className="font-bold">Emotional Harmony</span>
                      </div>
                    </div>

                    {/* PERSONALITY & LIFESTYLE PANEL */}
                    <div className="md:col-span-7 bg-stone-50 border border-stone-200 p-5 rounded-2xl space-y-4">
                      <h4 className="font-serif text-lg font-bold text-stone-900 flex items-center gap-1.5">
                        <UserCheck className="w-5 h-5 text-rose-600" /> Personality & Lifestyle Profile
                      </h4>

                      <div className="grid grid-cols-2 gap-3 text-xs">
                        <div className="bg-white p-3 rounded-lg border text-left">
                          <span className="text-[8px] font-mono text-stone-400 block uppercase">Personality type</span>
                          <span className="font-bold text-neutral-800 font-mono mt-0.5 block">{profile.personalityType}</span>
                        </div>
                        <div className="bg-white p-3 rounded-lg border text-left">
                          <span className="text-[8px] font-mono text-stone-400 block uppercase">Love Language</span>
                          <span className="font-bold text-neutral-800 font-mono mt-0.5 block">{profile.loveLanguage}</span>
                        </div>
                        <div className="bg-white p-3 rounded-lg border text-left col-span-2">
                          <span className="text-[8px] font-mono text-stone-400 block uppercase">Vibe Keys & Lifestyle</span>
                          <span className="text-zinc-700 block mt-0.5 font-mono">{profile.lifestyle}</span>
                        </div>
                        <div className="bg-white p-3 rounded-lg border text-left col-span-2">
                          <span className="text-[8px] font-mono text-stone-400 block uppercase">Core Values</span>
                          <span className="text-zinc-700 block mt-0.5 font-mono">{profile.values}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* CHEMISTRY PROFILE - REALTIME METERS */}
                  <div className="bg-[#fffcfc] border border-rose-100 p-6 rounded-2xl relative">
                    <h4 className="font-serif text-lg font-bold text-rose-950 flex items-center gap-1.5 mb-2">
                      <Sparkles className="w-5 h-5 text-rose-600 animate-pulse" /> Duo Chemistry Breakdown
                    </h4>
                    <p className="text-xs text-rose-800 mb-5 leading-normal">
                      Analytical synergy score based on psychological mapping of shared travel pace and remote values.
                    </p>

                    <div className="space-y-3.5">
                      {/* Metric 1 */}
                      <div>
                        <div className="flex justify-between items-baseline text-xs mb-1 font-mono">
                          <span className="font-bold text-[#553535]">Adventure Chemistry</span>
                          <span className="text-rose-700 font-bold">95%</span>
                        </div>
                        <div className="h-2 bg-stone-100 rounded-full overflow-hidden">
                          <div className="bg-rose-500 h-full rounded-full" style={{ width: '95%' }} />
                        </div>
                      </div>

                      {/* Metric 2 */}
                      <div>
                        <div className="flex justify-between items-baseline text-xs mb-1 font-mono">
                          <span className="font-bold text-[#553535]">Romantic Chemistry</span>
                          <span className="text-rose-700 font-bold">98%</span>
                        </div>
                        <div className="h-2 bg-stone-100 rounded-full overflow-hidden">
                          <div className="bg-rose-500 h-full rounded-full" style={{ width: '98%' }} />
                        </div>
                      </div>

                      {/* Metric 3 */}
                      <div>
                        <div className="flex justify-between items-baseline text-xs mb-1 font-mono">
                          <span className="font-bold text-[#553535]">Conversation/Intellect Chemistry</span>
                          <span className="text-rose-700 font-bold">92%</span>
                        </div>
                        <div className="h-2 bg-stone-100 rounded-full overflow-hidden">
                          <div className="bg-rose-400 h-full rounded-full" style={{ width: '92%' }} />
                        </div>
                      </div>

                      {/* Metric 4 */}
                      <div>
                        <div className="flex justify-between items-baseline text-xs mb-1 font-mono">
                          <span className="font-bold text-[#553535]">Travel Synchronization Harmony</span>
                          <span className="text-rose-700 font-bold">96%</span>
                        </div>
                        <div className="h-2 bg-stone-100 rounded-full overflow-hidden">
                          <div className="bg-rose-500 h-full rounded-full" style={{ width: '96%' }} />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* PREMIUM PHOTO GALLERY */}
                  <div className="space-y-3">
                    <h4 className="font-serif text-lg font-bold text-neutral-800">Memory HIGHLIGHTS Gallery</h4>
                    <div className="grid grid-cols-3 gap-3">
                      <div className="aspect-square rounded-2xl overflow-hidden bg-stone-100 border hover:opacity-95 transition-opacity">
                        <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80" alt="Gall-1" className="w-full h-full object-cover" />
                      </div>
                      <div className="aspect-square rounded-2xl overflow-hidden bg-stone-100 border hover:opacity-95 transition-opacity">
                        <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80" alt="Gall-2" className="w-full h-full object-cover" />
                      </div>
                      <div className="aspect-square rounded-2xl overflow-hidden bg-stone-100 border hover:opacity-95 transition-opacity">
                        <img src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=400&q=80" alt="Gall-3" className="w-full h-full object-cover" />
                      </div>
                    </div>
                  </div>

                  {/* PERSONAL STORIES SECTION WITH PROMPTS */}
                  <div className="space-y-4">
                    <h4 className="font-serif text-lg font-bold text-neutral-800">Sophia's Open Stories</h4>
                    <div className="space-y-3">
                      {profile.prompts.map((p, idx) => (
                        <div key={idx} className="bg-[#fafbf9] border border-stone-200/80 p-5 rounded-2xl">
                          <span className="text-[10px] uppercase font-mono tracking-wider font-bold text-rose-800 block mb-1">
                            Q: {p.q}
                          </span>
                          <p className="font-serif text-sm font-semibold text-neutral-850 leading-relaxed italic">
                            &ldquo;{p.a}&rdquo;
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                </motion.div>
              )}

              {/* C. BALANCED MODE PROFILE TEMPLATE */}
              {profile.mode === 'balanced' && (
                <motion.div
                  key="balanced-mode-layout"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  className="space-y-8"
                >
                  <p className="text-xs text-neutral-500 leading-normal bg-stone-50 border p-4 rounded-xl">
                    ⚡ You are currently in <strong>Balanced Mode</strong>. Your profile displays an equal split between your **Travel Identity** (for maps & travel mates) and your **Relationship Identity** (for emotional matching).
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    
                    {/* LEFT SPLIT: TRAVEL PORTRAIT */}
                    <div className="bg-white border text-left p-5 rounded-2xl space-y-4">
                      <div className="flex justify-between items-center border-b pb-2">
                        <h4 className="font-serif text-lg font-bold text-stone-900 flex items-center gap-1.5">
                          <Plane className="w-5 h-5 text-indigo-700" /> Travel Identity
                        </h4>
                        <span className="text-[9px] font-mono bg-indigo-50 text-indigo-800 font-bold px-2 py-0.5 rounded uppercase">CO-PILOT</span>
                      </div>
                      
                      <div className="space-y-2 text-xs">
                        <div className="flex justify-between">
                          <span className="font-mono text-stone-400">Pace Style</span>
                          <span className="font-semibold text-stone-880">{profile.travelPace}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="font-mono text-stone-400">Budget Tier</span>
                          <span className="font-semibold text-stone-880">{profile.budgetStyle}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="font-mono text-stone-400">Favorite Destination</span>
                          <span className="font-semibold text-stone-880">{profile.favDestination}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="font-mono text-stone-400">Travel Style</span>
                          <span className="font-semibold text-stone-880 text-right max-w-[150px] truncate">{profile.travelStyle}</span>
                        </div>
                      </div>
                      
                      <div className="bg-indigo-50/50 p-2.5 rounded-lg border border-indigo-150/50 text-[11px] leading-relaxed text-indigo-900">
                        <strong>Logistical Note:</strong> Overlap with Verified guides allows continuous joint-planning capabilities.
                      </div>
                    </div>

                    {/* RIGHT SPLIT: RELATIONSHIP PORTRAIT */}
                    <div className="bg-white border text-left p-5 rounded-2xl space-y-4">
                      <div className="flex justify-between items-center border-b pb-2">
                        <h4 className="font-serif text-lg font-bold text-stone-900 flex items-center gap-1.5">
                          <Heart className="w-5 h-5 text-rose-600" /> Relationship Identity
                        </h4>
                        <span className="text-[9px] font-mono bg-rose-50 text-rose-800 font-bold px-2 py-0.5 rounded uppercase">HARMONY</span>
                      </div>
                      
                      <div className="space-y-2 text-xs">
                        <div className="flex justify-between">
                          <span className="font-mono text-stone-400">Relationship Intent</span>
                          <span className="font-semibold text-stone-880 text-right truncate max-w-[160px]">{profile.relationshipIntent}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="font-mono text-stone-400">Love Language</span>
                          <span className="font-semibold text-stone-880">{profile.loveLanguage}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="font-mono text-stone-400">Personality Type</span>
                          <span className="font-semibold text-stone-885">{profile.personalityType}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="font-mono text-stone-400">Connection Standard</span>
                          <span className="font-semibold text-stone-880 truncate max-w-[150px]">Laughter & Detours</span>
                        </div>
                      </div>

                      <div className="bg-rose-50/50 p-2.5 rounded-lg border border-rose-150/50 text-[11px] leading-relaxed text-rose-900">
                        <strong>Chemistry Vibe matches:</strong> Highly synchronized with creative partners enjoying outdoor photography tours.
                      </div>
                    </div>

                  </div>
                </motion.div>
              )}

            </AnimatePresence>

            {/* ==========================================================
                COMMON MEMORY SYSTEMS (LIFE ARCHIVE AT BOTTOM)
                ========================================================== */}
            <div className="mt-12 pt-8 border-t border-solid border-stone-200">
              <span className="text-[10px] font-mono tracking-widest text-[#aa9570] uppercase block text-center mb-6">
                💮 LOVOYA MEMORY CABINET & PERMANENT ARCHIVE
              </span>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                <div className="p-4 bg-stone-50 border rounded-2xl">
                  <span className="text-2.5xl font-serif font-black text-stone-900 block">{profile.countriesVisited}</span>
                  <span className="text-[9px] font-mono text-stone-400 uppercase tracking-wider block mt-1">Countries Visited</span>
                </div>
                <div className="p-4 bg-stone-50 border rounded-2xl">
                  <span className="text-2.5xl font-serif font-black text-stone-900 block">{profile.tripsCompleted}</span>
                  <span className="text-[9px] font-mono text-stone-400 uppercase tracking-wider block mt-1">Trips Completed</span>
                </div>
                <div className="p-4 bg-stone-50 border rounded-2xl">
                  <span className="text-2.5xl font-serif font-black text-stone-900 block">4</span>
                  <span className="text-[9px] font-mono text-stone-400 uppercase tracking-wider block mt-1">Experiences Joined</span>
                </div>
                <div className="p-4 bg-stone-50 border rounded-2xl">
                  <span className="text-2.5xl font-serif font-black text-stone-900 block">18</span>
                  <span className="text-[9px] font-mono text-stone-400 uppercase tracking-wider block mt-1">People Connected</span>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* ======================================================================
            RIGHT COLUMN (SWIPE DISCOVERY DECK) - Col Span 4
            ====================================================================== */}
        <div className="xl:col-span-4 space-y-6">
          
          {/* DISCOVERY CONTROL SHELF */}
          <div className="bg-stone-900 text-stone-100 p-5 rounded-3xl shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono text-clay uppercase tracking-widest font-bold">LOVOYA EXPLORE RADAR</span>
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
            </div>
            
            <h3 className="font-serif text-lg font-bold text-white">Smart Match Hangar</h3>
            <p className="text-[11px] text-stone-300 leading-normal">
              Toggle matching domains below. The matching metrics & card CTAs change dynamically depending on the active portal.
            </p>

            {/* Smart discovery tabs */}
            <div className="grid grid-cols-2 gap-1.5 bg-stone-850 p-1 rounded-xl text-center text-xs font-semibold">
              <button
                onClick={() => setDiscoveryTab('travel')}
                className={`py-1.5 rounded-lg text-[10px] uppercase font-mono tracking-wider transition-all cursor-pointer ${
                  discoveryTab === 'travel' ? 'bg-indigo-600 text-white' : 'text-stone-400 hover:text-stone-200'
                }`}
              >
                🎒 Travel Mates
              </button>
              <button
                onClick={() => setDiscoveryTab('dating')}
                className={`py-1.5 rounded-lg text-[10px] uppercase font-mono tracking-wider transition-all cursor-pointer ${
                  discoveryTab === 'dating' ? 'bg-rose-600 text-white' : 'text-stone-400 hover:text-stone-200'
                }`}
              >
                💖 Dating Core
              </button>
            </div>
          </div>

          {/* ==========================================
              TRAVEL DISCOVERY DECK
              ========================================== */}
          {discoveryTab === 'travel' && (
            <div className="bg-white border rounded-3xl pb-6 p-4 shadow-xl space-y-4 text-left relative">
              <span className="text-[10px] font-mono bg-indigo-100 text-indigo-900 font-bold px-2.5 py-0.5 rounded-full inline-block uppercase">
                ✈️ Travel Discovery Gate
              </span>
              
              <div className="relative rounded-2xl overflow-hidden aspect-[3/3.2] bg-stone-100">
                <img 
                  src={currentTravelMatch.avatar} 
                  alt={currentTravelMatch.name} 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                
                {/* Match percentage pill */}
                <div className="absolute top-3 left-3 bg-neutral-950/80 text-white font-mono text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded-lg">
                  {currentTravelMatch.travelCompatibility}% COMPATIBLE
                </div>

                <div className="absolute bottom-3 left-3 right-3 bg-neutral-950/80 backdrop-blur-sm p-3.5 rounded-xl text-white">
                  <h4 className="font-serif text-lg leading-none font-bold">
                    {currentTravelMatch.name}, <span className="font-sans text-stone-300 font-normal">{currentTravelMatch.age}</span>
                  </h4>
                  <p className="font-cursive text-clay text-sm mt-1 mb-2">&ldquo;{currentTravelMatch.travelStyle}&rdquo;</p>
                  
                  <div className="text-[10px] text-stone-300 font-mono flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-clay" /> Upcoming: **{currentTravelMatch.upcomingDestination}**
                  </div>
                </div>
              </div>

              {/* Travel compatibility metrics inside Swipe deck */}
              <div className="space-y-3 bg-stone-50 p-4 border rounded-2xl text-xs">
                <div>
                  <span className="text-[8px] font-mono text-stone-400 uppercase tracking-widest block">MATCHER LOGISTICS EXHAUST</span>
                  <p className="text-[11px] leading-relaxed italic text-stone-700 mt-1">
                    &ldquo;{currentTravelMatch.compatibilityBreakdown}&rdquo;
                  </p>
                </div>
                
                <div className="grid grid-cols-2 gap-1.5 text-[10px] font-mono pt-2 border-t">
                  <div>🎒 PACE: {currentTravelMatch.pace}</div>
                  <div>💳 SPLIT: {currentTravelMatch.budget}</div>
                  <div>💤 SLEEP: {currentTravelMatch.sleep}</div>
                  <div>📅 ROUTE: {currentTravelMatch.planning}</div>
                </div>

                <div className="pt-2 border-t flex justify-between items-center text-[10px] font-mono text-emerald-800 bg-emerald-50 px-2.5 py-1.5 rounded-lg border-emerald-100">
                  <span>SYSTEM TRUST RATING:</span>
                  <span className="font-bold flex items-center gap-1">🛡️ {currentTravelMatch.trustScore}% Verified</span>
                </div>
              </div>

              {/* ACTION SWIPE TRIGGERS */}
              <div className="grid grid-cols-3 gap-2">
                <button 
                  onClick={() => setTravelIndex(prev => (prev + 1) % SAMPLE_TRAVEL_DISCOVERIES.length)}
                  className="bg-stone-100 hover:bg-stone-200 text-[#555] font-mono py-2.5 text-xs font-semibold rounded-xl cursor-pointer"
                >
                  Skip
                </button>
                <button 
                  onClick={() => triggerNotice(`Proposal conversation started with ${currentTravelMatch.name}`)}
                  className="bg-white border text-stone-850 hover:bg-stone-50 py-2.5 text-xs font-mono font-semibold rounded-xl cursor-pointer"
                >
                  Message
                </button>
                <button 
                  onClick={() => handleTravelTogether(currentTravelMatch)}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white font-mono py-2.5 text-xs font-bold rounded-xl flex items-center justify-center gap-1 cursor-pointer"
                >
                  Travel Together
                </button>
              </div>
            </div>
          )}

          {/* ==========================================
              DATING DISCOVERY DECK
              ========================================== */}
          {discoveryTab === 'dating' && (
            <div className="bg-white border rounded-3xl pb-6 p-4 shadow-xl space-y-4 text-left relative">
              <span className="text-[10px] font-mono bg-rose-100 text-rose-900 font-bold px-2.5 py-0.5 rounded-full inline-block uppercase">
                💞 Dating Discovery Gate
              </span>
              
              <div className="relative rounded-2xl overflow-hidden aspect-[3/3.2] bg-stone-100">
                <img 
                  src={currentDatingMatch.avatar} 
                  alt={currentDatingMatch.name} 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                
                {/* Match percentage pill */}
                <div className="absolute top-3 left-3 bg-rose-600 text-white font-mono text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded-lg">
                  {currentDatingMatch.chemistry.romantic}% CHEMISTRY
                </div>

                <div className="absolute bottom-3 left-3 right-3 bg-neutral-950/80 backdrop-blur-sm p-3.5 rounded-xl text-white">
                  <h4 className="font-serif text-lg leading-none font-bold">
                    {currentDatingMatch.name}, <span className="font-sans text-stone-300 font-normal">{currentDatingMatch.age}</span>
                  </h4>
                  <p className="font-cursive text-rose-300 text-sm mt-1 mb-2">&ldquo;{currentDatingMatch.relationshipIntent}&rdquo;</p>
                  
                  <div className="text-[10px] text-stone-300 font-mono flex items-center gap-1">
                    <UserCheck className="w-3.5 h-3.5 text-rose-400" /> Vibe: **{currentDatingMatch.personalityType}**
                  </div>
                </div>
              </div>

              {/* Personality prompt highlights inside Swipe deck */}
              <div className="space-y-3 bg-rose-50/40 p-4 border border-rose-100 rounded-2xl text-xs">
                <div>
                  <span className="text-[8px] font-mono text-rose-800 uppercase tracking-widest block font-bold">LOVOYA EMOTIONAL PROMPT</span>
                  <span className="text-[10.5px] font-bold text-rose-950 block mt-1">“{currentDatingMatch.prompts[0].q}”</span>
                  <p className="text-[11px] leading-relaxed text-zinc-700 font-serif italic mt-0.5">
                    &ldquo;{currentDatingMatch.prompts[0].a}&rdquo;
                  </p>
                </div>
                
                <div className="grid grid-cols-2 gap-1.5 text-[9.5px] font-mono pt-2 border-t border-rose-100">
                  <div>🔥 ADVENTURE: {currentDatingMatch.chemistry.adventure}%</div>
                  <div>💞 ROMANTIC: {currentDatingMatch.chemistry.romantic}%</div>
                  <div>🗣️ CONVERSATION: {currentDatingMatch.chemistry.conversation}%</div>
                  <div>☕ LIFESTYLE: {currentDatingMatch.chemistry.lifestyle}%</div>
                </div>

                <div className="pt-1.5 border-t border-rose-100 flex justify-between items-center text-[10px] font-mono">
                  <span className="text-stone-500">VALUES KEYWORD:</span>
                  <span className="font-bold text-rose-800 uppercase text-[9px]">{currentDatingMatch.values.split(',')[0]}</span>
                </div>
              </div>

              {/* ACTION RE-ROUTING BUTTONS */}
              <div className="grid grid-cols-3 gap-2">
                <button 
                  onClick={() => setDatingIndex(prev => (prev + 1) % SAMPLE_DATING_DISCOVERIES.length)}
                  className="bg-stone-550 border hover:bg-stone-100 text-[#555] font-mono py-2.5 text-xs font-semibold rounded-xl cursor-pointer"
                >
                  Pass
                </button>
                <button 
                  onClick={() => triggerNotice(`Live connection requested! Send messaging prompts.`)}
                  className="bg-white border border-rose-200 text-rose-900 hover:bg-rose-50 py-2.5 text-xs font-mono font-semibold rounded-xl cursor-pointer text-center"
                >
                  Message
                </button>
                <button 
                  onClick={() => triggerNotice(`You and ${currentDatingMatch.name} matched! Vibe notification sent! 💖`)}
                  className="bg-rose-600 hover:bg-rose-700 text-white font-mono py-2.5 text-xs font-bold rounded-xl cursor-pointer"
                >
                  Interested
                </button>
              </div>
            </div>
          )}

          {/* SECURITY & TRUST VERIFICATION SUMMARY BOX (PROMINENT SIGNALS FOR WOMEN) */}
          <div className="bg-emerald-50 border border-emerald-200 text-emerald-900 p-5 rounded-3xl space-y-3">
            <h4 className="font-serif text-[14px] font-bold text-emerald-950 flex items-center gap-1.5">
              <ShieldCheck className="w-5 h-5 text-emerald-700 shrink-0" /> Anti-Vibe Defense Panel
            </h4>
            <p className="text-[11px] text-emerald-800 leading-normal">
              Lovoya is built specifically with defense capabilities to safeguard women travelers and vetting levels:
            </p>
            <ul className="text-[10px] space-y-1 font-mono text-emerald-900">
              <li className="flex items-center gap-1.5">✓ **Identity Ground Truth Verification** via system passports</li>
              <li className="flex items-center gap-1.5">✓ **Mandatory Photo Vetting Validation** checks</li>
              <li className="flex items-center gap-1.5">✓ **Mutual Host Booking verification** to eliminate scammers</li>
            </ul>
          </div>

        </div>

      </div>

      {/* ==========================================
          INTERACTIVE MODALS & PORTAL NOTICES
          ========================================== */}
      
      {/* 1. Global Floating action alerts */}
      <AnimatePresence>
        {actionNotice && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-6 right-6 bg-stone-900 text-[#e0cb9f] py-3.5 px-6 rounded-2xl shadow-2xl border border-stone-700 z-50 flex items-center gap-2 max-w-sm text-xs font-mono"
          >
            <Sparkles className="w-4 h-4 text-amber-400 shrink-0 animate-ping" />
            <span>{actionNotice}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. LIVE PROFILE CORNER EDITOR MODAL */}
      {showEditor && (
        <div className="fixed inset-0 bg-neutral-900/60 flex items-center justify-center p-4 z-50 overflow-y-auto">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-3xl p-6 max-w-lg w-full border border-stone-200 shadow-2xl"
          >
            <div className="flex justify-between items-center border-b pb-3 mb-4">
              <h4 className="font-serif text-lg font-bold text-stone-900">Edit Adaptive Identity</h4>
              <button onClick={() => setShowEditor(false)} className="text-xl text-stone-400 hover:text-stone-700">×</button>
            </div>

            <div className="space-y-4 text-xs">
              <div>
                <label className="block text-[9px] font-mono text-stone-400 mb-1">First Name</label>
                <input 
                  type="text" 
                  value={editedName} 
                  onChange={(e) => setEditedName(e.target.value)}
                  className="w-full bg-stone-50 border p-2.5 rounded-lg focus:outline-none focus:border-clay"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[9px] font-mono text-stone-400 mb-1">Age</label>
                  <input 
                    type="number" 
                    value={editedAge} 
                    onChange={(e) => setEditedAge(parseInt(e.target.value) || 27)}
                    className="w-full bg-stone-50 border p-2.5 rounded-lg focus:outline-none focus:border-clay"
                  />
                </div>
                <div>
                  <label className="block text-[9px] font-mono text-stone-400 mb-1">Current City</label>
                  <input 
                    type="text" 
                    value={editedCity} 
                    onChange={(e) => setEditedCity(e.target.value)}
                    className="w-full bg-stone-50 border p-2.5 rounded-lg focus:outline-none focus:border-clay"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[9px] font-mono text-stone-400 mb-1">Current Vetted Status</label>
                <input 
                  type="text" 
                  value={editedStatus} 
                  onChange={(e) => setEditedStatus(e.target.value)}
                  className="w-full bg-stone-50 border p-2.5 rounded-lg focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[9px] font-mono text-stone-400 mb-1">Intent (Dating focus)</label>
                <input 
                  type="text" 
                  value={editedIntent} 
                  onChange={(e) => setEditedIntent(e.target.value)}
                  className="w-full bg-stone-50 border p-2.5 rounded-lg focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[9px] font-mono text-stone-400 mb-1">Primary Travel Style Badge</label>
                <input 
                  type="text" 
                  value={editedStyle} 
                  onChange={(e) => setEditedStyle(e.target.value)}
                  className="w-full bg-stone-50 border p-2.5 rounded-lg focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-2 text-xs font-mono">
              <button 
                onClick={() => setShowEditor(false)}
                className="bg-stone-100 hover:bg-stone-200 text-stone-700 px-4 py-2 rounded-lg"
              >
                Cancel
              </button>
              <button 
                onClick={saveProfileData}
                className="bg-clay text-white px-5 py-2 rounded-lg font-bold"
              >
                Save Identity Changes
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {/* 3. COMPATIBILITY CHECK OVERLAY */}
      {compatCheckResult && (
        <div className="fixed inset-0 bg-neutral-900/60 flex items-center justify-center p-4 z-50">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-3xl p-6 max-w-md w-full border border-stone-200 text-center shadow-2xl relative overflow-hidden"
          >
            {/* Background design */}
            <div className="absolute top-0 inset-x-0 h-2 bg-gradient-to-r from-rose-500 via-amber-400 to-rose-500" />
            <span className="text-3xl mt-4 inline-block">🚀</span>
            
            <h4 className="font-serif text-xl font-bold text-neutral-900 mt-2">Duo Chemistry Results</h4>
            <span className="text-xs font-mono text-stone-400">Comparing your bio with {compatCheckResult.partnerName}</span>

            <div className="my-6 p-4 bg-stone-50 border rounded-2xl">
              <div className="text-5xl font-serif font-black text-rose-600 block">{compatCheckResult.overall}%</div>
              <span className="text-[10px] font-mono text-stone-400 uppercase tracking-widest block mt-0.5">Overall Alignment Index</span>
              <p className="text-xs text-neutral-600 mt-3 leading-relaxed text-left font-serif">
                {compatCheckResult.details}
              </p>
            </div>

            <button 
              onClick={() => setCompatCheckResult(null)}
              className="w-full bg-[#13242c] text-white font-mono text-xs font-bold py-2.5 rounded-xl uppercase tracking-wider cursor-pointer"
            >
              Close Ledger
            </button>
          </motion.div>
        </div>
      )}

      {/* 4. ITINERARY SPLIT POPUP ("TRAVEL TOGETHER") */}
      {itineraryPopup && (
        <div className="fixed inset-0 bg-neutral-900/60 flex items-center justify-center p-4 z-50">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-[#fafaf3] rounded-3xl p-6 max-w-lg w-full border-4 border-dashed border-indigo-200 text-left shadow-2xl relative"
          >
            <div className="flex justify-between items-start border-b pb-3 mb-4">
              <div>
                <span className="text-[9px] font-mono text-indigo-700 block uppercase tracking-widest">SYSTEM DISPATCH PASS</span>
                <h4 className="font-serif text-lg font-bold text-stone-900">{itineraryPopup.title}</h4>
              </div>
              <button onClick={() => setItineraryPopup(null)} className="text-xl text-stone-400 hover:text-stone-700">×</button>
            </div>

            <p className="text-xs text-stone-600 mb-4 leading-normal">
              You requested to co-pilot with **{itineraryPopup.partner.name}** for their upcoming journey. Below are the logistical details approved by Lovoya:
            </p>

            <div className="bg-white p-4 border rounded-xl rounded-b-none space-y-2 text-xs border-dashed border-stone-250">
              <div className="flex justify-between text-stone-505 font-mono">
                <span>PLOTTED DESTINATION:</span>
                <span className="font-bold text-stone-900">{itineraryPopup.partner.upcomingDestination}</span>
              </div>
              <div className="flex justify-between text-stone-505 font-mono">
                <span>BOARDING WINDOW:</span>
                <span className="font-bold text-stone-900">{itineraryPopup.dates}</span>
              </div>
              <div className="flex justify-between text-stone-505 font-mono">
                <span>DUO ROOM ALLOCATION:</span>
                <span className="font-bold text-stone-900">Bespoke Suite Splits</span>
              </div>
            </div>

            <div className="bg-indigo-900 text-indigo-100 p-4 rounded-b-xl space-y-2 text-xs flex justify-between items-center">
              <div>
                <span className="text-[10px] font-mono opacity-80 block uppercase">Group Allocation Cap</span>
                <span className="font-bold text-[13px]">{itineraryPopup.spots} Open Spots ({itineraryPopup.group} Max Capacity)</span>
              </div>
              <span className="text-2xl">🌍✈️</span>
            </div>

            <div className="mt-5 flex gap-2">
              <button 
                onClick={() => setItineraryPopup(null)}
                className="w-1/3 bg-stone-100 hover:bg-stone-200 text-stone-700 font-mono text-xs py-2.5 rounded-xl cursor-pointer text-center"
              >
                Close Pass
              </button>
              <button 
                onClick={() => {
                  setItineraryPopup(null);
                  triggerNotice(`Successfully requested to split accommodation tickets for ${itineraryPopup.partner.name}'s flight!`);
                }}
                className="w-2/3 bg-indigo-600 hover:bg-indigo-700 text-white font-mono text-xs font-bold py-2.5 rounded-xl cursor-pointer text-center"
              >
                Confirm Spot & Lock Gate
              </button>
            </div>
          </motion.div>
        </div>
      )}

    </div>
  );
}
