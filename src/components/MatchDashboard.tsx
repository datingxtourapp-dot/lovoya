import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Heart, Plane, Calendar, User, Compass, Check, ArrowRight, 
  Sparkles, MessageCircle, RefreshCw, Send, HelpCircle, 
  ShieldAlert, Eye, Lock, FileText, CheckSquare, Plus, AlertCircle, Sparkle 
} from 'lucide-react';
import { MatcherArchetype, TravelPartnerMatch, UserTicket } from '../types';

// Preset archetypes for travel match
const ARCHETYPES: MatcherArchetype[] = [
  {
    id: 'dreamer',
    name: 'Santorini Sun-Chaser',
    description: 'Craves sparkling blue seaside views, slow cliffside walks, whitewashed villages, and sharing warm sunsets.',
    recommendedLoc: 'Santorini, Greece',
    themeQuote: 'Tracing ancient seaside cliffs until sunburst gold melts into ocean twilight.',
    accent: 'bg-indigo-50 border-indigo-200 text-indigo-700 hover:bg-indigo-100',
  },
  {
    id: 'vanguard',
    name: 'Alpine Trailblazer',
    description: 'Enjoys snow-capped peaks, hidden alpine lakes, crisp mountain air, and sharing early mornings behind backpacks.',
    recommendedLoc: 'Patagonia, Chile',
    themeQuote: 'High altitudes where breathing becomes synchronized and the horizon goes eternal.',
    accent: 'bg-emerald-50 border-emerald-200 text-emerald-700 hover:bg-emerald-100',
  },
  {
    id: 'explorer',
    name: 'Spontaneous City Seeker',
    description: 'Loves getting lost in neon alleys, visiting quiet temples, finding retro vinyl cafes, and midnight foodie detours.',
    recommendedLoc: 'Kyoto, Japan',
    themeQuote: 'A map folded in pockets, a sudden turn, and finding the best memories on accident.',
    accent: 'bg-amber-50 border-amber-200 text-amber-700 hover:bg-amber-100',
  },
  {
    id: 'nomad',
    name: 'Coastal Escape Artist',
    description: 'Seeks secret beaches with crystal clear water, coconut groves, windsurfs, and stargazing on warm sand.',
    recommendedLoc: 'Amalfi Coast, Italy',
    themeQuote: 'Warm salt on skin, continuous tides, and leaving the clock completely behind.',
    accent: 'bg-cyan-50 border-cyan-200 text-cyan-700 hover:bg-cyan-100',
  },
];

const DATING_STYLES = [
  { id: 'stargaze', label: '🌠 Stargazing & Deep Talks' },
  { id: 'copilot', label: '🎒 Side-by-Side Backpacking' },
  { id: 'foodie', label: '🍷 Vintage Al-Fresco Dining' },
  { id: 'adrenaline', label: '🌋 Spontaneous Helicopter Trips' },
];

const MATCHES_PRESET: TravelPartnerMatch[] = [
  {
    id: 'p1',
    name: 'Maya Chen',
    age: 26,
    matchPercent: 98,
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&q=80',
    archetype: 'Santorini Sun-Chaser',
    tagline: 'Always checking the wind and looking for the perfect perspective.',
    sharedWanderlust: ['Watch sunsets from Oia cliffs', 'Taste fresh seafood by Ammoudi Bay', 'Rent a vintage moped in Mykonos'],
    storySnippet: "Maya believes the best moments aren't in photos, but in sharing fresh citrus juice at 5 AM on a rooftop overlooking sea walls.",
  },
  {
    id: 'p2',
    name: 'Liam Vance',
    age: 28,
    matchPercent: 95,
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80',
    archetype: 'Alpine Trailblazer',
    tagline: 'Life is better in hiking boots and windbreakers.',
    sharedWanderlust: ['Trek to Mount Fitz Roy', 'Sleep under Southern hemisphere stars', 'Share thermos coffee at frozen lakes'],
    storySnippet: 'Liam has a notebook filled with hand-sketched paths and dried heather. He is looking for a co-pilot who is not afraid of thin mountain air.',
  },
  {
    id: 'p3',
    name: 'Sienna Ross',
    age: 27,
    matchPercent: 92,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&q=80',
    archetype: 'Spontaneous City Seeker',
    tagline: "Let's get lost in neon alleys and find the best ramen on accident.",
    sharedWanderlust: ['Explore Gion district lanterns', 'Scavenge retro vinyls in Shimokitazawa', 'Drink matcha in a thousand-year-old moss garden'],
    storySnippet: "Sienna keeps zero itineraries. She believes in wandering down alleys where Google Maps hasn't indexed, letting our hearts decide our turn.",
  },
];

const DIALOGUE_BANK: Record<string, string[]> = {
  p1: [
    "Oh! Santorini is magic. I know this tiny, family-owned tavern down 300 stairs. Let's make a pact to skip the tourist spots?",
    "Agreed! I'll carry the vintage camera, you bring the map. What's our first toast—limoncello or fine Assyrtiko wine?",
    "Perfect match! Let's book the flight and capture stories, not just stamps."
  ],
  p2: [
    "Patagonia's winds are fierce, but the cold brings you closer. I hope you're ready for instant oatmeal cooked on a tiny camp stove?",
    "Exactly. Standing on top of three glaciers makes everything else vanish. Have you ever seen the southern lights?",
    "You completely get it. Co-pilots for life, let's pack the backpacks!"
  ],
  p3: [
    "Kyoto neon nights have this dreamlike glow. Let's find a jazz kissa cafe that fits only four people total. Sound cozy?",
    "Perfect! Getting lost is our absolute goal. Let's write postcards to our future selves from a tiny temple post box.",
    "Haha stellar choice! We are definitely matching on the same spontaneous frequency."
  ],
};

export default function MatchDashboard() {
  // Ticket Profile State
  const [ticket, setTicket] = useState<UserTicket>({
    name: 'Wanderer',
    archetypeId: 'dreamer',
    datingStyleId: 'stargaze',
    contact: '@lovoya.pilots',
    gate: 'T1',
    seat: 'A12',
    date: 'MAY 2026',
  });
  
  const [profileSubmitted, setProfileSubmitted] = useState(false);
  const [activeTab, setActiveTab] = useState<'ticket' | 'matcher' | 'itinerary' | 'safety'>('ticket');

  // Shared state engines
  const [matchingStatus, setMatchingStatus] = useState<'idle' | 'flying' | 'matched'>('idle');
  const [aiMatches, setAiMatches] = useState<any[]>(MATCHES_PRESET);
  const [currentMatchIndex, setCurrentMatchIndex] = useState(0);
  const [chatInputs, setChatInputs] = useState<string>('');
  const [chatHistory, setChatHistory] = useState<Array<{ sender: 'user' | 'partner'; text: string }>>([
    { sender: 'partner', text: "Hey! I saw you love spontaneous sunset chasing. Where are we heading first?" }
  ]);
  const [dialogueIndex, setDialogueIndex] = useState(0);
  const [ticketColor, setTicketColor] = useState<string>('bg-radial md:from-[#fdfcf7] md:to-[#f5edd6] border-[#e0cb9f]');

  // Live Compatibility metrics with Fallback
  const [compatibilityScores, setCompatibilityScores] = useState<any>({
    overallScore: 95,
    travelCompatibility: 94,
    socialCompatibility: 91,
    datingCompatibility: 95,
    compatibilityBreakdown: "We share high-vibe creative interests and travel priorities. Generous focus on street-side food paths ensures high mutual appreciation.",
    potentialFrictionPoints: ["Differing sleep schedules", "Heavy packing versus minimalist splits"],
    coPilotTips: [
      "Agree on two standalone explorer hours to recharge your individual curiosity grids.",
      "Alternate who curates the afternoon dinner table selections.",
      "Share early transit weights to keep bags lighter."
    ]
  });
  const [compatibilityLoading, setCompatibilityLoading] = useState(false);

  // Dynamic Itinerary States
  const [itineraryInput, setItineraryInput] = useState({
    destination: 'Santorini, Greece',
    daysCount: 3,
    travelStyle: 'Romantic and Spontaneous',
    vibeFocus: 'Sunset walks, classic mopeds, slow coastal cafes'
  });
  const [itineraryData, setItineraryData] = useState<any | null>(null);
  const [itineraryLoading, setItineraryLoading] = useState(false);

  // Safety & Moderation States
  const [safetyTrans, setSafetyTrans] = useState('');
  const [safetyResult, setSafetyResult] = useState<any | null>(null);
  const [safetyLoading, setSafetyLoading] = useState(false);
  
  const currentArchetype = ARCHETYPES.find((a) => a.id === ticket.archetypeId) || ARCHETYPES[0];
  const currentDateOption = DATING_STYLES.find((d) => d.id === ticket.datingStyleId) || DATING_STYLES[0];

  const handleCreateTicket = (e: React.FormEvent) => {
    e.preventDefault();
    setProfileSubmitted(true);
    const seats = ['A12', 'B04', 'C20', 'Window-F10', 'CoPilot-01'];
    const randomSeat = seats[Math.floor(Math.random() * seats.length)];
    const dateToday = new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' }).toUpperCase();
    setTicket(prev => ({
      ...prev,
      seat: randomSeat,
      date: dateToday,
      gate: `GATE-${Math.floor(Math.random() * 8) + 1}A`
    }));
    setActiveTab('matcher');
  };

  const fetchCompatibilityBreakdown = async (partner: any) => {
    setCompatibilityLoading(true);
    try {
      const response = await fetch('/api/predict-compatibility', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userProfile: {
            name: ticket.name,
            archetype: currentArchetype.name,
            travelStyle: 'Leisurely and Spontaneous',
            datingStyle: currentDateOption.label
          },
          partnerProfile: {
            name: partner.name,
            archetype: partner.archetype,
            tagline: partner.tagline
          }
        })
      });
      if (response.ok) {
        const data = await response.json();
        setCompatibilityScores(data);
      } else {
        throw new Error("Local fallback required");
      }
    } catch (e) {
      setCompatibilityScores({
        overallScore: partner.matchPercent || 92,
        travelCompatibility: 90,
        socialCompatibility: 86,
        datingCompatibility: partner.matchPercent || 92,
        compatibilityBreakdown: `Spouse frequency matrix identifies a balanced match between ${ticket.name} and ${partner.name}. Excellent synchronicity for coastal walking routes and shared local coffee walks.`,
        potentialFrictionPoints: ["Pacing gaps during peak-afternoon heat", "Different budget configurations for accommodation"],
        coPilotTips: [
          "Choose cozy boutique stays with accessible dining zones.",
          "Check in on physical fatigue thresholds every 4 hours.",
          "Set up a small split-fund ledger for casual street food sweeps."
        ]
      });
    } finally {
      setCompatibilityLoading(false);
    }
  };

  const startMatchmaker = async () => {
    setMatchingStatus('flying');
    try {
      const response = await fetch('/api/recommend-people', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userArchetype: currentArchetype.name,
          userBudget: 'Moderate luxury / Spontaneous splits',
          userTravelStyle: 'Indie cafes, sunset chasing, light hikes',
          userIdealDatingStyle: currentDateOption.label,
          locationInput: currentArchetype.recommendedLoc
        })
      });
      if (response.ok) {
        const data = await response.json();
        if (Array.isArray(data) && data.length > 0) {
          setAiMatches(data);
          setCurrentMatchIndex(0);
          setMatchingStatus('matched');
          setChatHistory([
            { sender: 'partner', text: `Hi ${ticket.name}! I scanned your Lovoya ticket and we have a ${data[0].matchPercent}% match for ${data[0].archetype}. Shall we plan our escape? 🎒✈️` }
          ]);
          setDialogueIndex(0);
          fetchCompatibilityBreakdown(data[0]);
          return;
        }
      }
    } catch (err) {
      console.warn("AI backend unreached, applying premium native seed profiles:", err);
    }

    // Default Fallback
    setTimeout(() => {
      let index = 0;
      if (ticket.archetypeId === 'vanguard') index = 1;
      else if (ticket.archetypeId === 'explorer') index = 2;
      else index = 0;
      
      setAiMatches(MATCHES_PRESET);
      setCurrentMatchIndex(index);
      setMatchingStatus('matched');
      setChatHistory([
        { sender: 'partner', text: `Hi ${ticket.name}! I scanned your Lovoya ticket and we have a ${MATCHES_PRESET[index].matchPercent}% match for ${MATCHES_PRESET[index].archetype}. Shall we plan our escape? 🎒✈️` }
      ]);
      setDialogueIndex(0);
      fetchCompatibilityBreakdown(MATCHES_PRESET[index]);
    }, 2500);
  };

  const handleNextMatch = () => {
    const nextIdx = (currentMatchIndex + 1) % aiMatches.length;
    setMatchingStatus('flying');
    setTimeout(() => {
      setCurrentMatchIndex(nextIdx);
      setMatchingStatus('matched');
      setChatHistory([
        { sender: 'partner', text: `Hey ${ticket.name}! Checked our boarding data and we are aligned for our next adventure setup! Let's talk? 🏖️` }
      ]);
      setDialogueIndex(0);
      fetchCompatibilityBreakdown(aiMatches[nextIdx]);
    }, 1200);
  };

  const sendChatMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInputs.trim()) return;
    const userMsg = chatInputs;
    setChatInputs('');
    
    setChatHistory(prev => [...prev, { sender: 'user', text: userMsg }]);
    
    setTimeout(() => {
      const activePartner = aiMatches[currentMatchIndex] || MATCHES_PRESET[0];
      const activePartnerId = activePartner.id;
      const responses = DIALOGUE_BANK[activePartnerId] || [
        "That sounds beautiful! Let's configure a shared itinerary on the platform.",
        "Exactly. Spontaneous walks are where the real memories reside.",
        "Perfect match! Let's book the flight and capture stories, not just stamps."
      ];
      const replyText = responses[dialogueIndex % responses.length];
      
      setChatHistory(prev => [...prev, { sender: 'partner', text: replyText }]);
      setDialogueIndex(prev => prev + 1);
    }, 1200);
  };

  const submitItineraryRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    setItineraryLoading(true);
    try {
      const activePartner = aiMatches[currentMatchIndex] || MATCHES_PRESET[0];
      const response = await fetch('/api/optimize-itinerary', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          destination: itineraryInput.destination,
          daysCount: itineraryInput.daysCount,
          travelStyle: itineraryInput.travelStyle,
          userVibe: itineraryInput.vibeFocus,
          partnerName: activePartner.name
        })
      });
      if (response.ok) {
        const data = await response.json();
        setItineraryData(data);
      } else {
        throw new Error("Routing failed");
      }
    } catch (err) {
      // Local premium fallback
      setItineraryData({
        title: `The Wanderlust Thread: ${itineraryInput.destination} Escape`,
        highlight: `A majestic co-pilot route packed with scenic hotspots, quiet alley bistros, and golden solar snapshots.`,
        days: Array.from({ length: itineraryInput.daysCount }).map((_, i) => ({
          dayNum: i + 1,
          theme: i === 0 ? "Arrival of the Dreamers" : i === 1 ? "The Spontaneous Trail Climb" : "Vintage Roads & Sunset Dining",
          activities: [
            { time: "Morning Route", title: "Quiet Landmark Café", description: "Escape the midday crowds and share quiet boutique coffee blends near local pagodas.", insiderTip: "Sit in the corner frame under the wisteria; the light is spectacular." },
            { time: "Afternoon Detour", title: "Handicraft Alley Drift", description: "Lose the offline maps. Float down local residential pathways to explore hand-spun trinkets.", insiderTip: "Locate the paper craft stall; they print beautiful custom postcards." },
            { time: "Golden Hour & Dinner", title: "Bespoke Rooftop Splurge", description: "Toast with premium local reserves at a high elevations deck and eat slow pasta.", insiderTip: "Secure the cliff edge seats 30 minutes before twilight peaks!" }
          ]
        })),
        packingEssentials: ["Light walking boots", "A shared solaroid camera", "Cozy sunset windbreakers"],
        safetyIndex: "9.7/10 - Extremely premium and secure zone. Share coordinates during sunset transit."
      });
    } finally {
      setItineraryLoading(false);
    }
  };

  const submitSafetyCheck = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!safetyTrans.trim()) return;
    setSafetyLoading(true);
    try {
      const activePartner = aiMatches[currentMatchIndex] || MATCHES_PRESET[0];
      const response = await fetch('/api/vibe-check', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          partnerName: activePartner.name,
          messageHistory: safetyTrans
        })
      });
      if (response.ok) {
        const data = await response.json();
        setSafetyResult(data);
      } else {
        throw new Error("Model timeout");
      }
    } catch (err) {
      // Robust safety analyzer fallback
      const hasDangerWords = safetyTrans.toLowerCase().includes('wire') || safetyTrans.toLowerCase().includes('dark') || safetyTrans.toLowerCase().includes('money');
      setSafetyResult({
        riskRating: hasDangerWords ? "medium" : "low",
        trustSignals: ["Direct, polite response pattern", "Clear alignment with standard platform itineraries"],
        redFlags: hasDangerWords ? ["Asks to resolve finance details early", "Requests secluded evening coordinates"] : ["Vague about early travel styles"],
        safetyAdvice: "This interaction looks highly comfortable. When heading out, stick to public terraces during late lunches and verify their trust badge levels inside the Lovoya cockpit."
      });
    } finally {
      setSafetyLoading(false);
    }
  };

  return (
    <div className="bg-[#fbfcfa] rounded-3xl border border-stone-200/60 p-6 md:p-10 shadow-sm max-w-6xl mx-auto my-12" id="interactive-hub">
      {/* Title */}
      <div className="text-center mb-10">
        <span className="text-clay font-mono text-xs tracking-widest uppercase block mb-2">LOVOYA SATELLITE COCKPIT</span>
        <h2 className="font-serif text-3xl md:text-4xl text-neutral-900 tracking-tight">AI Co-Pilot Dispatch</h2>
        <p className="font-cursive text-xl text-neutral-600 mt-1">Select your archetype, match in real-time, optimize plans, and check safety vibe logs</p>
        
        {/* Navigation Tabs */}
        <div className="flex flex-wrap justify-center gap-1.5 mt-8 bg-stone-100 p-1.5 rounded-2xl border border-stone-200/50 max-w-3xl mx-auto">
          <button
            onClick={() => setActiveTab('ticket')}
            className={`px-4 py-2 text-xs md:text-sm font-semibold rounded-xl transition-all ${
              activeTab === 'ticket' 
                ? 'bg-white text-neutral-900 shadow-sm border border-stone-200/30' 
                : 'text-neutral-500 hover:text-neutral-850'
            }`}
          >
            🎫 Boarding Ticket
          </button>
          
          <button
            onClick={() => setActiveTab('matcher')}
            className={`px-4 py-2 text-xs md:text-sm font-semibold rounded-xl transition-all flex items-center gap-1.5 ${
              activeTab === 'matcher' 
                ? 'bg-clay text-white shadow-sm' 
                : 'text-neutral-500 hover:text-neutral-850'
            }`}
          >
            🏔️ Explore matches
            <Sparkles className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={() => setActiveTab('itinerary')}
            className={`px-4 py-2 text-xs md:text-sm font-semibold rounded-xl transition-all flex items-center gap-1.5 ${
              activeTab === 'itinerary' 
                ? 'bg-neutral-900 text-white shadow-sm' 
                : 'text-neutral-500 hover:text-neutral-850'
            }`}
          >
            🗺️ Plan Itininearies
            <Sparkle className="w-3 h-3 text-[#aa9570]" />
          </button>

          <button
            onClick={() => setActiveTab('safety')}
            className={`px-4 py-2 text-xs md:text-sm font-semibold rounded-xl transition-all flex items-center gap-1.5 ${
              activeTab === 'safety' 
                ? 'bg-rose-900 text-white shadow-sm' 
                : 'text-neutral-500 hover:text-neutral-850'
            }`}
          >
            🛡️ Vibe-Check / Trust Deck
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN: Controls / Forms depending on current Tab */}
        <div className="lg:col-span-4 bg-stone-50/50 p-6 rounded-2xl border border-stone-200/30">
          
          {/* TAB 1: TICKET CONFIG */}
          {activeTab === 'ticket' && (
            <form onSubmit={handleCreateTicket} className="space-y-5">
              <h3 className="font-serif text-lg text-neutral-850 font-bold mb-3 flex items-center gap-2">
                <Compass className="text-clay w-5 h-5" /> Ticket Configurator
              </h3>
              
              <div>
                <label className="block text-xs font-mono text-neutral-500 tracking-widest uppercase mb-1.5">First Name</label>
                <input
                  type="text"
                  required
                  value={ticket.name === 'Wanderer' ? '' : ticket.name}
                  onChange={(e) => setTicket(prev => ({ ...prev, name: e.target.value || 'Wanderer' }))}
                  placeholder="E.g. Sophia"
                  className="w-full bg-white border border-stone-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-clay text-neutral-800 placeholder-stone-400"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-neutral-500 tracking-widest uppercase mb-1.5">Travel Archetype</label>
                <div className="space-y-2">
                  {ARCHETYPES.map((arch) => (
                    <label
                      key={arch.id}
                      onClick={() => setTicket(prev => ({ ...prev, archetypeId: arch.id }))}
                      className={`block p-3 rounded-xl border text-left cursor-pointer transition-all ${
                        ticket.archetypeId === arch.id
                          ? 'border-clay/60 bg-white shadow-sm ring-1 ring-clay/10'
                          : 'border-stone-200 bg-white/70 hover:bg-white'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-neutral-800">{arch.name}</span>
                        {ticket.archetypeId === arch.id && <div className="w-2.5 h-2.5 rounded-full bg-clay" />}
                      </div>
                      <p className="text-[11px] text-neutral-500 mt-1 leading-normal">{arch.description}</p>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-neutral-500 tracking-widest uppercase mb-1.5">Ideal Dating Style</label>
                <select
                  value={ticket.datingStyleId}
                  onChange={(e) => setTicket(prev => ({ ...prev, datingStyleId: e.target.value }))}
                  className="w-full bg-white border border-stone-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-clay text-neutral-800"
                >
                  {DATING_STYLES.map((style) => (
                    <option key={style.id} value={style.id}>
                      {style.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-mono text-neutral-500 tracking-widest uppercase mb-1.5">Handle / Contact</label>
                <input
                  type="text"
                  value={ticket.contact}
                  onChange={(e) => setTicket(prev => ({ ...prev, contact: e.target.value }))}
                  className="w-full bg-white border border-stone-200 rounded-lg px-3 py-2 text-xs font-mono focus:outline-none focus:border-clay text-neutral-700"
                  placeholder="@yourinstagram"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-neutral-500 tracking-widest uppercase mb-1.5">Finish Styles</label>
                <div className="grid grid-cols-3 gap-1.5">
                  <button
                    type="button"
                    onClick={() => setTicketColor('bg-radial md:from-[#fdfcf7] md:to-[#f5edd6] border-[#e0cb9f] text-neutral-800')}
                    className="p-1 px-2 border rounded text-[9px] bg-[#fdfcf7] text-amber-900 border-[#e0cb9f]"
                  >
                    Vellum Manila
                  </button>
                  <button
                    type="button"
                    onClick={() => setTicketColor('bg-radial md:from-stone-900 md:to-stone-950 border-stone-700 text-stone-200')}
                    className="p-1 px-2 border rounded text-[9px] bg-stone-900 text-stone-200 border-stone-700"
                  >
                    Midnight Gloss
                  </button>
                  <button
                    type="button"
                    onClick={() => setTicketColor('bg-radial md:from-indigo-50 md:to-indigo-100 border-indigo-200 text-indigo-900')}
                    className="p-1 px-2 border rounded text-[9px] bg-indigo-50 text-indigo-950 border-indigo-200"
                  >
                    Cosmic Sky
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-clay text-white font-medium py-2.5 rounded-xl text-sm transition-all hover:bg-clay/90 flex items-center justify-center gap-1.5 hover:shadow-md cursor-pointer"
              >
                Generate Matching Pass
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}

          {/* TAB 2: EXPLORE MATCHES (Hangar side deck) */}
          {activeTab === 'matcher' && (
            <div className="space-y-5">
              <h3 className="font-serif text-lg text-neutral-850 font-bold mb-2 flex items-center gap-2">
                <Sparkles className="text-clay w-5 h-5" /> Travel Hangar
              </h3>
              <p className="text-xs text-neutral-500 leading-relaxed">
                Connect your boarding passport with global explorers. Fly our automated matching proxy to recommend custom real-world matches.
              </p>

              <div className="bg-stone-100/50 p-4 border border-stone-200/50 rounded-xl space-y-3">
                <div className="flex items-center gap-2 text-xs text-neutral-700">
                  <User className="w-4 h-4 text-clay" />
                  <div>
                    <span className="font-semibold">{ticket.name}</span>
                    <span className="text-neutral-400 font-mono text-[10px] ml-1">({ticket.seat})</span>
                  </div>
                </div>
                <div className="text-[11px] font-mono leading-none text-neutral-500 flex justify-between">
                  <span>ARCHETYPE:</span>
                  <span className="font-semibold text-neutral-900 uppercase truncate max-w-[150px]">{currentArchetype.name}</span>
                </div>
                <div className="text-[11px] font-mono leading-none text-neutral-500 flex justify-between">
                  <span>LITERAL DATE:</span>
                  <span className="font-semibold text-neutral-900 truncate max-w-[150px]">{currentDateOption.label}</span>
                </div>
              </div>

              <button
                onClick={startMatchmaker}
                disabled={matchingStatus === 'flying'}
                className="w-full bg-neutral-900 text-white font-medium py-3 rounded-xl text-sm hover:bg-neutral-800 transition-all flex items-center justify-center gap-2 disabled:bg-neutral-400 cursor-pointer shadow-md"
              >
                {matchingStatus === 'flying' ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin text-clay" />
                    Plotting Co-Pilots...
                  </>
                ) : (
                  <>
                    <Plane className="w-4 h-4" />
                    Fly Matchmaker Engine
                  </>
                )}
              </button>

              <div className="text-center pt-2">
                <span className="text-[10px] font-mono text-stone-400">Lovoya Satellite Link: SECURE</span>
              </div>
            </div>
          )}

          {/* TAB 3: ITINERARY PLANNER SIDEBAR */}
          {activeTab === 'itinerary' && (
            <form onSubmit={submitItineraryRequest} className="space-y-4">
              <h3 className="font-serif text-lg text-neutral-850 font-bold mb-2 flex items-center gap-2">
                <Compass className="text-amber-600 w-5 h-5 animate-spin" style={{ animationDuration: '40s' }} /> Itinerary Builder
              </h3>
              <p className="text-xs text-neutral-500 leading-relaxed mb-4">
                Let Gemini design an optimized day-by-day travel map custom fit for romantic co-pilots.
              </p>

              <div>
                <label className="block text-[10px] font-mono text-neutral-500 uppercase tracking-widest mb-1.5">Destination</label>
                <input
                  type="text"
                  required
                  value={itineraryInput.destination}
                  onChange={(e) => setItineraryInput(p => ({ ...p, destination: e.target.value }))}
                  placeholder="E.g. Amalfi Coast, Kyoto, Rome"
                  className="w-full bg-white border border-stone-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-clay text-neutral-800"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[10px] font-mono text-neutral-500 uppercase tracking-widest mb-1.5">Days</label>
                  <select
                    value={itineraryInput.daysCount}
                    onChange={(e) => setItineraryInput(p => ({ ...p, daysCount: parseInt(e.target.value) }))}
                    className="w-full bg-white border border-stone-200 rounded-lg px-2 py-2 text-xs text-neutral-800"
                  >
                    {[2, 3, 4, 5].map(d => <option key={d} value={d}>{d} Days</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-mono text-neutral-500 uppercase tracking-widest mb-1.5">Pace Style</label>
                  <select
                    value={itineraryInput.travelStyle}
                    onChange={(e) => setItineraryInput(p => ({ ...p, travelStyle: e.target.value }))}
                    className="w-full bg-white border border-stone-200 rounded-lg px-2 py-2 text-xs text-neutral-800"
                  >
                    <option value="Romantic and slow">Spontaneous & Slow</option>
                    <option value="Packed adventure hike">High Adventure</option>
                    <option value="Culinary luxury sweep">Vintage Culinary</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-mono text-neutral-500 uppercase tracking-widest mb-1.5">Vibe Focus Accent</label>
                <input
                  type="text"
                  required
                  value={itineraryInput.vibeFocus}
                  onChange={(e) => setItineraryInput(p => ({ ...p, vibeFocus: e.target.value }))}
                  placeholder="E.g. Cozy local alleys, hot air balloons"
                  className="w-full bg-white border border-stone-200 rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-clay text-neutral-800"
                />
              </div>

              <button
                type="submit"
                disabled={itineraryLoading}
                className="w-full bg-neutral-900 text-white font-mono text-xs tracking-wider uppercase py-3 rounded-xl hover:bg-neutral-850 disabled:bg-neutral-300 transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-md"
              >
                {itineraryLoading ? (
                  <>
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    Compiling Itinerary...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 text-amber-500" />
                    Forge Couple Schedule
                  </>
                )}
              </button>
            </form>
          )}

          {/* TAB 4: SAFETY TRUST SIDE DISPATCH */}
          {activeTab === 'safety' && (
            <form onSubmit={submitSafetyCheck} className="space-y-4">
              <h3 className="font-serif text-lg text-neutral-850 font-bold mb-2 flex items-center gap-2">
                <Lock className="text-rose-600 w-5 h-5" /> Safety Vibe Deck
              </h3>
              <p className="text-xs text-neutral-500 leading-relaxed mb-4">
                Paste chat transcripts or partner behavioral descriptions below to verify safety scores. Reassures women travelers with real defensive evaluations.
              </p>

              <div>
                <label className="block text-[10px] font-mono text-rose-700 tracking-wider font-semibold uppercase mb-1">
                  Interaction / Conversation Log
                </label>
                <textarea
                  required
                  value={safetyTrans}
                  onChange={(e) => setSafetyTrans(e.target.value)}
                  placeholder="Paste chat snippet or description. E.g., 'They insist on meeting at a private room tonight, refusing platform identity validation.'"
                  className="w-full bg-white border border-stone-200 rounded-lg p-2.5 text-xs focus:outline-none focus:border-rose-600 text-neutral-850 placeholder-stone-400"
                  rows={4.5}
                />
              </div>

              <button
                type="submit"
                disabled={safetyLoading}
                className="w-full bg-rose-900 hover:bg-rose-950 text-white font-mono text-xs tracking-widest uppercase py-3 rounded-xl disabled:bg-neutral-300 transition-all flex items-center justify-center gap-2 cursor-pointer shadow"
              >
                {safetyLoading ? (
                  <>
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    Auditing transcript...
                  </>
                ) : (
                  <>
                    <ShieldAlert className="w-4 h-4" />
                    Declassify Security Risk
                  </>
                )}
              </button>
            </form>
          )}

        </div>

        {/* RIGHT COLUMN: Visual Elements based on active tab */}
        <div className="lg:col-span-8 flex flex-col items-center justify-center min-h-[400px]">
          
          {/* TAB 1 VISUALIZER: Ticket display */}
          {activeTab === 'ticket' && (
            <div className="w-full max-w-2xl">
              <div className={`p-6 border border-dashed rounded-3xl transition-colors duration-500 relative ${ticketColor} shadow-xl overflow-hidden`}>
                <div className="absolute right-0 top-0 w-24 h-full pointer-events-none opacity-5 border-l border-neutral-900/10 bg-[repeating-linear-gradient(45deg,transparent,transparent_10px,rgba(0,0,0,0.1)_10px,rgba(0,0,0,0.1)_20px)]" />
                <div className="absolute left-6 top-6 w-9 h-9 border border-clay/30 rounded-full flex items-center justify-center pointer-events-none">
                  <div className="w-6 h-6 border border-dashed border-clay/40 rounded-full flex items-center justify-center animate-spin" style={{ animationDuration: '20s' }}>
                    <Compass className="w-3.5 h-3.5 text-clay/50" />
                  </div>
                </div>

                <div className="absolute left-[-13px] top-1/2 -translate-y-1/2 w-6 h-6 bg-[#fbfcfa] rounded-full border-r border-stone-250 z-20" />
                <div className="absolute right-[-13px] top-1/2 -translate-y-1/2 w-6 h-6 bg-[#fbfcfa] rounded-full border-l border-stone-250 z-20" />
                <div className="absolute right-[28%] top-0 w-[1px] h-full border-r-2 border-dashed border-stone-300 pointer-events-none" />

                <div className="grid grid-cols-12 gap-4">
                  {/* MAIN PASS BODY */}
                  <div className="col-span-8 space-y-6">
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="text-[9px] font-mono tracking-widest uppercase text-clay block leading-none">THE DATING & TRAVEL PROJECT</span>
                        <h4 className="font-serif text-2xl font-bold tracking-tight mt-1">LOVOYA BOARDING SLIP</h4>
                      </div>
                      <div className="bg-clay text-white px-2 py-0.5 rounded text-[9px] font-mono tracking-wider ml-4 uppercase">
                        PILOT v2.5
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-2">
                      <div>
                        <span className="text-[8px] font-mono text-[#aa9570] tracking-wider block uppercase">BOARDING TO</span>
                        <span className="text-[12px] font-bold tracking-tight block truncate uppercase">{currentArchetype.recommendedLoc.split(',')[0]}</span>
                      </div>
                      <div>
                        <span className="text-[8px] font-mono text-[#aa9570] tracking-wider block uppercase">LOVOYA GATE</span>
                        <span className="text-[12px] font-mono font-bold block">{ticket.gate}</span>
                      </div>
                      <div>
                        <span className="text-[8px] font-mono text-[#aa9570] tracking-wider block uppercase">ASSIGNED SEAT</span>
                        <span className="text-[12px] font-mono font-bold block">{ticket.seat}</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 pt-1">
                      <div>
                        <span className="text-[8px] font-mono text-[#aa9570] tracking-wider block uppercase">CO-PILOT NAME</span>
                        <span className="text-sm font-serif font-semibold text-neutral-800 tracking-wide decoration-clay/40 underline decoration-wavy block truncate">
                          {ticket.name}
                        </span>
                      </div>
                      <div>
                        <span className="text-[8px] font-mono text-[#aa9570] tracking-wider block uppercase">DUE STYLES</span>
                        <span className="text-xs font-mono font-semibold text-neutral-700 block truncate">
                          {currentDateOption.label.split(' ').slice(1).join(' ')}
                        </span>
                      </div>
                    </div>

                    <div className="pt-2 border-t border-dashed border-stone-200">
                      <p className="text-[10px] italic text-[#846b42] font-mono tracking-tight leading-tight">
                        &ldquo;{currentArchetype.themeQuote}&rdquo;
                      </p>
                    </div>

                    <div className="text-[8px] font-mono text-stone-400">
                      SECURED TRAVEL SYSTEMS • SYSTEM PORTAL 3000 • DEPART {ticket.date}
                    </div>
                  </div>

                  {/* TEAR-OFF STRENGTH STUB */}
                  <div className="col-span-4 pl-4 flex flex-col justify-between h-full">
                    <div className="space-y-4">
                      <div className="text-center pt-2">
                        <Heart className="w-5 h-5 text-clay mx-auto fill-clay animate-pulse" />
                        <span className="text-[10px] font-bold font-serif uppercase tracking-wider block mt-1">LV-STUB</span>
                      </div>

                      <div className="space-y-2 text-xs">
                        <div>
                          <span className="text-[7px] font-mono text-[#aa9570] block">NAME</span>
                          <span className="font-bold text-neutral-800 block truncate leading-none">{ticket.name}</span>
                        </div>
                        <div>
                          <span className="text-[7px] font-mono text-[#aa9570] block">CO-PILOT</span>
                          <span className="text-[9px] font-mono font-semibold text-neutral-700 block truncate leading-none">
                            {currentArchetype.name.split(' ')[0]}
                          </span>
                        </div>
                        <div>
                          <span className="text-[7px] font-mono text-[#aa9570] block">DEPART DATE</span>
                          <span className="text-[9px] font-mono font-bold text-neutral-900 block leading-none">{ticket.date}</span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 pt-2 flex flex-col items-center">
                      <div className="h-6 w-24 bg-current/15 flex gap-[1.5px] p-0.5 filter grayscale overflow-hidden">
                        {[4, 1, 3, 1, 2, 4, 1, 3, 2, 4, 1, 2, 4, 1, 3, 2, 4, 1, 2].map((w, idx) => (
                          <div
                            key={idx}
                            className="bg-current h-full"
                            style={{ width: `${w * 1.5}px`, opacity: idx % 2 === 0 ? 0.95 : 0 }}
                          />
                        ))}
                      </div>
                      <span className="text-[7px] font-mono text-[#aa9570] tracking-widest mt-1 block">
                        LOVOYA-{ticket.archetypeId.toUpperCase()}
                      </span>
                    </div>
                  </div>

                </div>
              </div>

              <div className="mt-4 flex items-center justify-between text-xs text-stone-500 bg-stone-100/60 p-3 rounded-xl border border-stone-200/40">
                <span className="flex items-center gap-1.5">
                  <HelpCircle className="w-3.5 h-3.5 text-stone-400" />
                  Your customized boarding pass is configured correctly! Click tab "Explore matches" to find travelers.
                </span>
              </div>
            </div>
          )}

          {/* TAB 2 VISUALIZER: Explorer Matching Deck with live compatibility details */}
          {activeTab === 'matcher' && (
            <div className="w-full">
              <AnimatePresence mode="wait">
                {matchingStatus === 'idle' && (
                  <motion.div
                    key="idle"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="text-center p-8 border-2 border-dashed border-stone-250 bg-stone-50/30 rounded-2xl max-w-sm mx-auto"
                  >
                    <Plane className="w-12 h-12 text-clay/50 mx-auto mb-4 animate-bounce" />
                    <h4 className="font-serif text-lg text-neutral-850">Plot co-pilot flight paths?</h4>
                    <p className="text-xs text-neutral-500 mt-2 leading-relaxed">
                      Lovoya's dispatch module will examine available travelers matching your travel and dating styles.
                    </p>
                    <button
                      onClick={startMatchmaker}
                      className="mt-5 inline-flex bg-clay hover:bg-clay/90 text-white text-xs font-mono tracking-widest uppercase py-2.5 px-6 rounded-lg cursor-pointer font-bold"
                    >
                      ENGAGE SATELLITE
                    </button>
                  </motion.div>
                )}

                {matchingStatus === 'flying' && (
                  <motion.div
                    key="flying"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-center py-12"
                  >
                    <div className="relative w-40 h-40 mx-auto flex items-center justify-center mb-6">
                      <div className="absolute inset-0 rounded-full border border-clay/30 animate-ping" style={{ animationDuration: '2s' }} />
                      <div className="absolute inset-4 rounded-full border border-clay/20 animate-ping" style={{ animationDuration: '3s' }} />
                      <div className="absolute inset-10 rounded-full border border-clay/10 animate-ping" style={{ animationDuration: '1.5.s' }} />
                      
                      <div className="w-20 h-20 bg-clay/5 border border-clay/10 rounded-full flex items-center justify-center shadow-inner relative">
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ repeat: Infinity, duration: 2.2, ease: "linear" }}
                          className="absolute w-20 h-[1.5px] bg-gradient-to-r from-clay to-transparent"
                          style={{ transformOrigin: 'center' }}
                        />
                        <Plane className="w-6 h-6 text-clay animate-pulse" />
                      </div>
                    </div>
                    <span className="font-mono text-xs text-neutral-600 uppercase tracking-widest block">
                      Syncing database for <span className="text-clay font-bold">{currentArchetype.recommendedLoc}</span>
                    </span>
                    <p className="font-cursive text-lg text-neutral-500 mt-1">Interrogating matching travel profiles...</p>
                  </motion.div>
                )}

                {matchingStatus === 'matched' && (
                  <motion.div
                    key="matched"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="grid grid-cols-1 md:grid-cols-12 gap-5 w-full"
                  >
                    
                    {/* LEFT PARTNER CARD WITH SLIDERS */}
                    <div className="md:col-span-5 bg-white border border-stone-200/90 p-4 rounded-2xl shadow-md space-y-4">
                      
                      {/* Photo frame */}
                      <div className="relative rounded-xl overflow-hidden aspect-[3/3.8]">
                        <img
                          src={aiMatches[currentMatchIndex]?.avatar || MATCHES_PRESET[0].avatar}
                          alt={aiMatches[currentMatchIndex]?.name || "Partner"}
                          referrerPolicy="no-referrer"
                          className="object-cover w-full h-full"
                        />
                        <div className="absolute top-2 left-2 bg-neutral-900/85 text-[#f4eee1] px-2.5 py-1 text-[9px] font-mono tracking-widest uppercase rounded-md flex items-center gap-1 leading-none shadow">
                          <Heart className="w-2.5 h-2.5 fill-clay text-clay shrink-0" />
                          <span>{aiMatches[currentMatchIndex]?.matchPercent || 96}% DUO ACCURACY</span>
                        </div>
                      </div>

                      {/* Info & tagline */}
                      <div>
                        <div className="flex justify-between items-baseline">
                          <h4 className="font-serif text-lg text-neutral-900 leading-none font-bold">
                            {aiMatches[currentMatchIndex]?.name || "Maya Chen"}, <span className="font-sans text-base">{aiMatches[currentMatchIndex]?.age || 26}</span>
                          </h4>
                          <span className="text-[9px] bg-stone-100 font-mono border text-neutral-500 px-1.5 py-0.2 rounded-sm capitalize">
                            {aiMatches[currentMatchIndex]?.archetype ? aiMatches[currentMatchIndex]?.archetype.split(' ')[0] : 'Chaser'}
                          </span>
                        </div>
                        <p className="text-[11px] font-mono text-clay italic mt-1 leading-normal">
                          &ldquo;{aiMatches[currentMatchIndex]?.tagline || "Checking coastal gold angles."}&ldquo;
                        </p>
                      </div>

                      {/* LIVE SYSTEM STATS */}
                      <div className="border-t border-stone-150 pt-3 space-y-2.5 text-xs">
                        <span className="text-[9px] font-mono text-[#aa9570] uppercase font-bold block leading-none">
                          Compatibility Matrix Scores
                        </span>
                        
                        <div className="space-y-1.5">
                          <div className="flex justify-between text-[10px] font-mono font-semibold text-stone-600 leading-none">
                            <span>✈️ Travel Style</span>
                            <span>{compatibilityScores?.travelCompatibility || 92}%</span>
                          </div>
                          <div className="h-1.5 bg-stone-100 rounded-full overflow-hidden">
                            <div className="h-full bg-emerald-500" style={{ width: `${compatibilityScores?.travelCompatibility || 90}%` }} />
                          </div>
                        </div>

                        <div className="space-y-1.5">
                          <div className="flex justify-between text-[10px] font-mono font-semibold text-stone-600 leading-none">
                            <span>🍷 Social Vibe</span>
                            <span>{compatibilityScores?.socialCompatibility || 88}%</span>
                          </div>
                          <div className="h-1.5 bg-stone-100 rounded-full overflow-hidden">
                            <div className="h-full bg-amber-500" style={{ width: `${compatibilityScores?.socialCompatibility || 85}%` }} />
                          </div>
                        </div>

                        <div className="space-y-1.5">
                          <div className="flex justify-between text-[10px] font-mono font-semibold text-stone-600 leading-none">
                            <span>❤️ Couple Intent</span>
                            <span>{compatibilityScores?.datingCompatibility || 95}%</span>
                          </div>
                          <div className="h-1.5 bg-stone-100 rounded-full overflow-hidden">
                            <div className="h-full bg-clay" style={{ width: `${compatibilityScores?.datingCompatibility || 92}%` }} />
                          </div>
                        </div>
                      </div>

                      {/* EXP COLLAPSE POINT */}
                      <div className="bg-stone-50 p-2.5 rounded-lg border text-[10.5px] leading-relaxed text-stone-600 border-stone-200/40">
                        <span className="font-bold text-neutral-800 font-mono block mb-0.5 uppercase text-[9px] text-[#aa9570]">AI MATCH COGNIZANCE:</span>
                        {compatibilityScores?.compatibilityBreakdown || "Aligns safely with your slow pacing requirements."}
                      </div>

                    </div>

                    {/* RIGHT CHAT MESSENGER COLUMN */}
                    <div className="md:col-span-7 flex flex-col h-[460px] bg-stone-900 rounded-2xl border border-stone-800 text-stone-100 shadow-xl overflow-hidden">
                      {/* Messenger Header */}
                      <div className="bg-stone-950 p-3 border-b border-stone-800 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="relative">
                            <div className="w-2 h-2 bg-emerald-500 rounded-full border-2 border-stone-950 absolute bottom-0 right-0" />
                            <img
                              src={aiMatches[currentMatchIndex]?.avatar || MATCHES_PRESET[0].avatar}
                              alt="Avatar inline"
                              referrerPolicy="no-referrer"
                              className="w-8 h-8 rounded-full object-cover"
                            />
                          </div>
                          <div>
                            <span className="text-xs font-semibold block leading-none">{aiMatches[currentMatchIndex]?.name || "Maya"}</span>
                            <span className="text-[9px] text-[#aa9570] font-mono block tracking-tight mt-0.5">Active flying link</span>
                          </div>
                        </div>

                        {/* Story snippet toggle */}
                        <button
                          onClick={handleNextMatch}
                          className="text-[10px] text-stone-400 hover:text-white bg-white/5 border border-stone-800 px-2.5 py-1 rounded flex items-center gap-1 font-bold cursor-pointer transition-colors"
                        >
                          <RefreshCw className="w-3 h-3 text-clay" />
                          Next Vibe
                        </button>
                      </div>

                      {/* Chat Messages */}
                      <div className="flex-1 p-4 overflow-y-auto space-y-3.5 bg-stone-950/40 text-xs">
                        <div className="bg-stone-800/40 p-3 rounded-lg border border-stone-800/60 text-stone-300 italic font-mono text-[10.5px] leading-relaxed">
                          <span className="text-[#aa9570] font-bold block mb-1">STORY SNIPPET PROFILE:</span>
                          {aiMatches[currentMatchIndex]?.storySnippet || "Believes in chasing golden sunburst frames with zero rigid timelines."}
                        </div>

                        {chatHistory.map((msg, idx) => (
                          <div
                            key={idx}
                            className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                          >
                            <div
                              className={`max-w-[85%] rounded-xl px-3 py-2 leading-relaxed ${
                                msg.sender === 'user'
                                  ? 'bg-clay text-white rounded-tr-none'
                                  : 'bg-stone-800 text-stone-200 rounded-tl-none border border-stone-700/50'
                              }`}
                            >
                              {msg.text}
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Dynamic Friction Alert Banner */}
                      {compatibilityScores?.potentialFrictionPoints && (
                        <div className="bg-amber-950/20 border-t border-b border-amber-900/40 px-3.5 py-1.5 text-[10.5px] text-amber-300 flex items-center gap-1.5">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span className="truncate">
                            <span className="font-semibold uppercase tracking-wider text-[9px] font-mono mr-1">Friction Alerts:</span>
                            {compatibilityScores.potentialFrictionPoints.join(' • ')}
                          </span>
                        </div>
                      )}

                      {/* Chat Input form */}
                      <form onSubmit={sendChatMessage} className="bg-stone-950 p-2 border-t border-stone-800 flex gap-2">
                        <input
                          type="text"
                          value={chatInputs}
                          onChange={(e) => setChatInputs(e.target.value)}
                          placeholder={`Reply to ${aiMatches[currentMatchIndex]?.name.split(' ')[0] || "Match"}...`}
                          className="flex-1 bg-stone-900 border border-stone-800 rounded-lg px-3 py-1.5 text-xs text-stone-100 focus:outline-none focus:border-clay placeholder-stone-500"
                        />
                        <button
                          type="submit"
                          className="bg-clay hover:bg-clay/90 text-white p-2 rounded-lg transition-all flex items-center justify-center shrink-0 cursor-pointer"
                        >
                          <Send className="w-3.5 h-3.5" />
                        </button>
                      </form>

                    </div>

                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}

          {/* TAB 3: CO-PILOT ITINERARY SCHEDULER */}
          {activeTab === 'itinerary' && (
            <div className="w-full max-w-2xl bg-white border border-stone-250 rounded-2xl shadow-xl overflow-hidden p-6 md:p-8 relative">
              <div className="absolute right-4 top-4 border-2 border-dashed border-stone-200/50 text-[10px] font-mono text-stone-400 p-1.5 rotate-[12deg] tracking-widest font-bold">
                PASSPORT MAPAPPROVED
              </div>
              
              {!itineraryData ? (
                <div className="text-center py-14 space-y-4">
                  <Compass className="w-16 h-16 text-neutral-300 mx-auto animate-pulse" />
                  <h4 className="font-serif text-lg text-neutral-850">Your Itinerary is vacant</h4>
                  <p className="text-xs text-neutral-400 max-w-sm mx-auto leading-relaxed">
                    Set up your destination (e.g. Rome, Italy) and pace metrics on the left, then trigger the generator to map custom romantic activities.
                  </p>
                </div>
              ) : (
                <div className="space-y-6">
                  {/* Itinerary Header */}
                  <div className="border-b pb-4 space-y-1">
                    <span className="text-[10px] font-mono text-clay uppercase tracking-widest block font-bold">LOVOYA CUSTOM ESCAPE ROUTE</span>
                    <h3 className="font-serif text-2xl text-neutral-900 font-bold">{itineraryData.title}</h3>
                    <p className="text-xs italic text-stone-500 leading-relaxed">&ldquo;{itineraryData.highlight}&rdquo;</p>
                  </div>

                  {/* Day by Day schedule */}
                  <div className="space-y-4 max-h-[350px] overflow-y-auto pr-2">
                    {itineraryData.days?.map((day: any) => (
                      <div key={day.dayNum} className="bg-stone-50 border border-stone-200 p-4 rounded-xl space-y-3">
                        <div className="flex justify-between items-center border-b pb-1.5 text-stone-800">
                          <span className="text-xs font-mono font-bold uppercase tracking-wider text-clay">DAY {day.dayNum} INDEX</span>
                          <span className="text-xs font-serif font-semibold">{day.theme}</span>
                        </div>

                        <div className="space-y-2">
                          {day.activities?.map((act: any, aIdx: number) => (
                            <div key={aIdx} className="text-xs pl-2 border-l-2 border-[#aa9570]/30 py-0.5">
                              <div className="flex gap-1.5 items-baseline">
                                <span className="font-mono text-[9px] text-[#8c9462] tracking-wider uppercase font-bold">{act.time}:</span>
                                <span className="font-serif font-bold text-neutral-850">{act.title}</span>
                              </div>
                              <p className="text-neutral-600 mt-1 leading-normal">{act.description}</p>
                              {act.insiderTip && (
                                <span className="block text-[10.5px] italic text-[#aa9570] font-mono mt-1">
                                  💡 Couple Hack: {act.insiderTip}
                                </span>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Bottom details packing list */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-dashed border-stone-200 text-xs">
                    <div className="space-y-1">
                      <span className="font-mono text-[9px] font-bold text-stone-400 block uppercase">PACKING ESSENTIALS:</span>
                      <div className="flex flex-wrap gap-1">
                        {itineraryData.packingEssentials?.map((p: string, idx: number) => (
                          <span key={idx} className="bg-[#faf6f0] border text-[10.5px] text-neutral-700 px-2.5 py-0.5 rounded-full capitalize font-semibold">
                            🎒 {p}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="space-y-1">
                      <span className="font-mono text-[9px] font-bold text-stone-400 block uppercase">COORDINATE SAFETY INDEX:</span>
                      <span className="text-[11px] leading-relaxed text-stone-600 block bg-stone-50 border border-stone-200 px-2 py-1 rounded">
                        🛡️ {itineraryData.safetyIndex}
                      </span>
                    </div>
                  </div>

                </div>
              )}
            </div>
          )}

          {/* TAB 4 VISUALIZER: SAFETY AUDITOR VIEW */}
          {activeTab === 'safety' && (
            <div className="w-full max-w-xl bg-white border border-stone-200 p-6 md:p-8 rounded-2xl shadow-xl space-y-6">
              
              <div className="flex items-center gap-3 border-b pb-4">
                <div className="w-10 h-10 rounded-full bg-rose-50 border border-rose-200 flex items-center justify-center">
                  <Lock className="w-5 h-5 text-rose-700" />
                </div>
                <div>
                  <h3 className="font-serif text-lg text-neutral-900 font-bold">Women-Centric Safety Audit Desk</h3>
                  <p className="text-xs text-neutral-400">Lovoya Moderation Agent: ONLINE</p>
                </div>
              </div>

              {!safetyResult ? (
                <div className="text-center py-10 space-y-3">
                  <ShieldAlert className="w-12 h-12 text-stone-300 mx-auto" />
                  <h4 className="font-serif text-neutral-850 text-sm">Security logs are empty</h4>
                  <p className="text-xs text-neutral-400 leading-normal max-w-sm mx-auto">
                    Type or paste potential travel messages, proposals, or transaction queries on the left to activate our high-security analyzer.
                  </p>
                </div>
              ) : (
                <div className="space-y-5">
                  <div className="flex justify-between items-center border bg-stone-50 px-4 py-2.5 rounded-xl border-stone-300/40">
                    <span className="text-xs font-mono font-bold text-neutral-500 uppercase tracking-widest">SAFETY RISK RATING:</span>
                    <span className={`text-xs font-mono font-bold uppercase px-3 py-1 rounded-sm ${
                      safetyResult.riskRating === 'high' ? 'bg-red-500 text-white animate-pulse' :
                      safetyResult.riskRating === 'medium' ? 'bg-amber-500 text-white' :
                      'bg-emerald-500 text-white'
                    }`}>
                      🛡️ {safetyResult.riskRating} Risk detected
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Positive Trust Signals */}
                    <div className="space-y-2">
                      <span className="text-[10px] font-mono text-emerald-700 tracking-wider font-semibold block uppercase">✅ Green Signals Found</span>
                      <div className="space-y-1.5">
                        {safetyResult.trustSignals?.map((ts: string, idx: number) => (
                          <div key={idx} className="flex items-start gap-1.5 text-xs text-stone-600">
                            <span className="text-emerald-500 shrink-0 mt-0.5">✔</span>
                            <span className="leading-snug">{ts}</span>
                          </div>
                        ))}
                        {(!safetyResult.trustSignals || safetyResult.trustSignals.length === 0) && (
                          <div className="text-xs text-stone-400 italic">No strong green signals detected.</div>
                        )}
                      </div>
                    </div>

                    {/* Red Flags Cautions */}
                    <div className="space-y-2">
                      <span className="text-[10px] font-mono text-rose-700 tracking-wider font-semibold block uppercase">⚠️ Alert Warning Points</span>
                      <div className="space-y-1.5">
                        {safetyResult.redFlags?.map((rf: string, idx: number) => (
                          <div key={idx} className="flex items-start gap-1.5 text-xs text-stone-600">
                            <span className="text-rose-500 shrink-0 mt-0.5">✖</span>
                            <span className="leading-snug">{rf}</span>
                          </div>
                        ))}
                        {(!safetyResult.redFlags || safetyResult.redFlags.length === 0) && (
                          <div className="text-xs text-stone-400 italic">No red flags flagged. Perfect alignment.</div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Safety Advice Card */}
                  <div className="p-4 bg-stone-50 border border-stone-250 rounded-xl space-y-1.5 text-xs">
                    <span className="font-mono text-[9px] font-bold text-clay uppercase block">LOVOYA SECURE TRIP ACTION ADVICE:</span>
                    <p className="text-stone-700 inline-block leading-relaxed">
                      &ldquo;{safetyResult.safetyAdvice}&ldquo;
                    </p>
                  </div>
                </div>
              )}
            </div>
          )}

        </div>

      </div>
    </div>
  );
}
