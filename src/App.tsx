import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Heart, Plane, Camera, Compass, Globe, Users, Star, 
  MapPin, Check, Sparkles, MessageSquare, Apple, PlaySquare, 
  Instagram, Facebook, FileText, ChevronLeft, ChevronRight, Bookmark
} from 'lucide-react';
import PolaroidCard from './components/PolaroidCard';
import MatchDashboard from './components/MatchDashboard';
import BucketList from './components/BucketList';
import LovoyaProfileSystem from './components/LovoyaProfileSystem';

// Helper for quick smooth scrolls
const scrollToId = (id: string) => {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth' });
  }
};

const GUESTBOOK_STORY_PRESETS = [
  {
    couple: 'Emma & Tyler',
    dest: 'Santorini, Greece',
    text: 'We matched on Lovoya after matching on our shared love for winding coastal trails and local vineyards. Booking our Santorini caldera adventure changed our lives forever. 10/10 recommendation!',
    rating: 5,
    tag: 'stamped',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=300&q=80',
    date: 'April 2026'
  },
  {
    couple: 'Julio & Claire',
    dest: 'Kyoto Trails',
    text: 'Getting lost in Gion backstreets under glowing orange lanterns was mystical, but having someone to hold hands with and split steamed buns made it warm. Absolute soulmates!',
    rating: 5,
    tag: 'cherished',
    avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=300&q=80',
    date: 'May 2026'
  },
  {
    couple: 'Marcus & Rhea',
    dest: 'Patagonia Peaks',
    text: 'Everyone said backpacking the O-circuit in Fitz Roy was too extreme for a first major date. Lovoya proved them wrong. Standing by frozen alpine lakes with him was true magic.',
    rating: 5,
    tag: 'wild',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&q=80',
    date: 'January 2026'
  }
];

export default function App() {
  const [guestEntries, setGuestEntries] = useState(GUESTBOOK_STORY_PRESETS);
  const [activeGuestIdx, setActiveGuestIdx] = useState(0);

  // Guestbook inputs state
  const [guestName, setGuestName] = useState('');
  const [guestDest, setGuestDest] = useState('Cappadocia, Turkey');
  const [guestReview, setGuestReview] = useState('');
  const [guestRating, setGuestRating] = useState(5);
  const [guestSticker, setGuestSticker] = useState('stamped');
  const [submittedStory, setSubmittedStory] = useState(false);

  const prevGuest = () => {
    setActiveGuestIdx(prev => (prev === 0 ? guestEntries.length - 1 : prev - 1));
  };

  const nextGuest = () => {
    setActiveGuestIdx(prev => (prev === guestEntries.length - 1 ? 0 : prev + 1));
  };

  const submitGuestStory = (e: FormEvent) => {
    e.preventDefault();
    if (!guestName.trim() || !guestReview.trim()) return;

    const newStory = {
      couple: guestName.trim(),
      dest: guestDest,
      text: guestReview.trim(),
      rating: guestRating,
      tag: guestSticker,
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80', // default lovely avatar
      date: 'JUST NOW'
    };

    setGuestEntries(prev => [newStory, ...prev]);
    setActiveGuestIdx(0);
    setGuestName('');
    setGuestReview('');
    setSubmittedStory(true);
    setTimeout(() => setSubmittedStory(false), 3000);
  };

  return (
    <div className="min-h-screen bg-[#faf6f0] text-neutral-850 font-sans selection:bg-clay/10 selection:text-clay antialiased relative overflow-hidden">
      
      {/* Dynamic Background subtle elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-gradient-to-tr from-coral-50/10 to-transparent blur-3xl pointer-events-none" />
      <div className="absolute top-[30%] right-[-10%] w-[40%] h-[60%] bg-gradient-to-bl from-amber-50/10 to-transparent blur-3xl pointer-events-none" />

      {/* Floating Header Navbar */}
      <header className="sticky top-0 bg-[#faf6f0]/80 backdrop-blur-md border-b border-stone-200/40 z-55 py-3 px-4 md:px-8 shadow-[0_2px_15px_-10px_rgba(0,0,0,0.05)]">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-1 cursor-pointer" onClick={() => scrollToId('top-page')}>
            <Heart className="w-5 h-5 text-clay fill-clay/20 animate-pulse" />
            <span className="font-serif font-bold text-lg text-neutral-900 tracking-tight">LOVOYA</span>
          </div>
          
          <nav className="hidden md:flex items-center gap-8 text-xs font-mono tracking-wider uppercase text-neutral-500">
            <button onClick={() => scrollToId('top-page')} className="hover:text-clay cursor-pointer transition-colors">THE COLLAGE</button>
            <button onClick={() => scrollToId('lovoya-profile-system-section')} className="hover:text-clay cursor-pointer transition-colors text-clay underline decoration-dotted decoration-clay underline-offset-4">IDENTITY HUB</button>
            <button onClick={() => scrollToId('interactive-hub')} className="hover:text-clay cursor-pointer transition-colors">MATCH HANGAR</button>
            <button onClick={() => scrollToId('bucket-list')} className="hover:text-clay cursor-pointer transition-colors">ADVENTURE BOARD</button>
            <button onClick={() => scrollToId('guestbook')} className="hover:text-clay cursor-pointer transition-colors">COMMUNITY VOWS</button>
          </nav>

          <button 
            onClick={() => scrollToId('interactive-hub')}
            className="bg-clay hover:bg-clay/90 text-white font-mono text-[10px] tracking-widest uppercase px-4 py-2 rounded-full cursor-pointer transition-all hover:shadow-md"
          >
            JOIN PILOT
          </button>
        </div>
      </header>

      {/* Main Container */}
      <main id="top-page" className="pb-24">

        {/* 1. HERO BRAND SECTION */}
        <section className="pt-10 pb-8 text-center px-4 max-w-4xl mx-auto relative">
          
          {/* Accent heart borders */}
          <div className="flex items-center justify-center gap-1.5 md:gap-3 text-clay text-xs tracking-[0.25em] font-mono leading-none mb-4 uppercase">
            <Heart className="w-3.5 h-3.5 fill-clay" />
            <span>The Dating & Travel Project</span>
            <Heart className="w-3.5 h-3.5 fill-clay" />
          </div>

          {/* Majestic LOVOYA custom logo */}
          <div className="flex items-center justify-center gap-1 md:gap-2 select-none my-6">
            <span className="font-serif text-6xl md:text-8xl font-black tracking-tight text-neutral-800 leading-none">LOV</span>
            {/* Custom SVG Heart with handsketched style replacing circular O */}
            <svg className="w-16 h-16 md:w-24 md:h-24 text-clay shrink-0 fill-none" viewBox="0 0 100 100">
              <defs>
                <linearGradient id="roseSun" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#c86b59" />
                  <stop offset="100%" stopColor="#e3957a" />
                </linearGradient>
              </defs>
              <g transform="translate(5, 5) scale(0.9)">
                {/* Simulated Hand-sketched glowing heart path */}
                <path 
                  d="M50 85 C50 85, 12 50, 12 30 A 18 18 0 0 1 48 15 C50 20 50 20 52 15 A 18 18 0 0 1 88 30 C88 50, 50 85, 50 85 Z" 
                  fill="url(#roseSun)" 
                  fillOpacity="0.12"
                  stroke="url(#roseSun)" 
                  strokeWidth="3.5"
                  strokeLinecap="round" 
                  strokeLinejoin="round"
                  className="animate-pulse"
                />
                <path 
                  d="M48 83 C25 60, 20 45, 20 31 A 10 10 0 0 1 40 21" 
                  stroke="#c86b59"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                <path 
                  d="M53 14 C65 18, 77 30, 77 44" 
                  stroke="#c86b59"
                  strokeWidth="1"
                  strokeLinecap="round"
                />
              </g>
            </svg>
            <span className="font-serif text-6xl md:text-8xl font-black tracking-tight text-neutral-800 leading-none">YA</span>
          </div>

          {/* Inline icon sub-headings */}
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-mono text-xs text-neutral-500 tracking-wider font-semibold uppercase mt-4">
            <div className="flex items-center gap-1.5">
              <Heart className="w-4 h-4 text-clay fill-clay/10" />
              <span>Love More</span>
            </div>
            <span className="hidden sm:inline text-neutral-300">•</span>
            <div className="flex items-center gap-1.5">
              <Compass className="w-4 h-4 text-clay" />
              <span>Travel Far</span>
            </div>
            <span className="hidden sm:inline text-neutral-300">•</span>
            <div className="flex items-center gap-1.5">
              <Camera className="w-4 h-4 text-clay" />
              <span>Create Memories</span>
            </div>
          </div>

          {/* Dotted lines / handwritten phrases */}
          <div className="mt-8 select-none">
            <h2 className="font-cursive text-3.5xl md:text-4.5xl text-clay leading-none">Connecting hearts.</h2>
            <p className="font-mono text-xs md:text-sm text-neutral-850 font-bold tracking-widest uppercase mt-2.5">
              Exploring the world.
            </p>
          </div>
        </section>

        {/* 2. THE VISUAL COLLAGE GRID (THE POSTER REPLICATED) */}
        <section className="px-4 py-8 max-w-7xl mx-auto relative">
          
          {/* Animated decorative flying paper plane path dotted across the collage */}
          <div className="absolute inset-0 pointer-events-none opacity-45 hidden lg:block select-none">
            <svg className="w-full h-full text-stone-300" strokeDasharray="6,6" fill="none">
              <path d="M 50,150 Q 250,50 400,220 T 800,240 T 1100,50" stroke="#c86b59" strokeWidth="1.5" />
              <circle cx="400" cy="220" r="5" fill="#c86b59" className="animate-ping" />
              <circle cx="800" cy="240" r="5" fill="#c86b59" />
              <path d="M 400,225 L 395,220 L 400,215 Z" fill="#c86b59" /> 
            </svg>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-6">
            
            {/* LEFT COLLAGE CELL: Tilted Polaroid Stack */}
            <div className="lg:col-span-3 space-y-8 flex flex-col items-center">
              
              {/* Hot Air Balloon Cappadocia */}
              <PolaroidCard
                id="cappadocia-card"
                src="https://images.unsplash.com/photo-1518156677180-95a2893f3e9f?auto=format&fit=crop&w=600&q=80"
                alt="Cappadocia Sunrise balloons"
                title="Discover new places"
                rotation="rotate-[-4deg]"
                taped={true}
                badge="Turkey"
              />

              {/* Roadtrip Map couple */}
              <PolaroidCard
                id="roadtrip-card"
                src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=600&q=80"
                alt="Couple looking at roadtrip map"
                title="Share new experiences"
                rotation="rotate-[3deg]"
                pinned={true}
                badge="Vibe Test"
              />

              {/* Beach memories */}
              <PolaroidCard
                id="beach-card"
                src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80"
                alt="Amazing sandy beach"
                title="Make memories together"
                rotation="rotate-[-2deg]"
                taped={true}
                badge="Golden Hour"
              />
            </div>

            {/* CENTER CELL: The Arch Window centerpiece standing out magnificently */}
            <div className="lg:col-span-6 flex flex-col items-center justify-center">
              <div className="relative group">
                
                {/* Arch frame halo */}
                <div className="absolute -inset-1.5 bg-gradient-to-tr from-clay/30 via-amber-200/15 to-clay/30 rounded-[120px_120px_24px_24px] blur-xl opacity-70 group-hover:opacity-100 transition-opacity" />
                
                {/* Arch Window Frame container */}
                <div className="relative w-[300px] sm:w-[360px] md:w-[410px] aspect-[3/4.5] bg-parchment rounded-[180px_180px_32px_32px] p-4 pb-6 border-4 border-white shadow-2xl overflow-hidden transition-transform duration-500 hover:scale-[1.01]">
                  
                  {/* Sunset Greece Arch landscape */}
                  <div className="w-full h-[92%] rounded-[170px_170px_24px_24px] overflow-hidden bg-neutral-200 border-2 border-stone-200/80 relative">
                    <img
                      src="https://images.unsplash.com/photo-1527631746610-bca00a040d60?auto=format&fit=crop&w=800&q=80"
                      alt="Santorini Greece backpack couple sunset"
                      referrerPolicy="no-referrer"
                      className="object-cover w-full h-full object-[center_35%] transition-transform duration-[12s] ease-out group-hover:scale-105"
                    />

                    {/* Sunset clouds overlays */}
                    <div className="absolute bottom-0 inset-x-0 h-1/3 bg-gradient-to-t from-orange-400/25 to-transparent pointer-events-none" />

                    {/* Stamp overlay internally */}
                    <div className="absolute top-8 right-8 border border-white/40 text-white/50 text-[10px] uppercase font-mono tracking-widest px-2 py-0.5 rounded-sm rotate-[15deg]">
                      Gate Approved
                    </div>
                  </div>

                  {/* Arched subtitle */}
                  <div className="mt-4 text-center select-none">
                    <span className="font-serif font-bold text-[#13242c] text-xs tracking-[0.25em] uppercase">
                      MATCH • TRAVEL • EXPERIENCE
                    </span>
                    <h5 className="font-cursive text-[#c86b59] text-3xl mt-0.5 leading-none">
                      All in one journey.
                    </h5>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT CELL: Vintage post block & Cozy campfire polaroid */}
            <div className="lg:col-span-3 space-y-10 flex flex-col items-center">
              
              {/* Torn postcard letter snippet */}
              <div className="p-6 bg-white border border-stone-250/90 relative rounded-xl w-[260px] md:w-[280px] hover:rotate-1 transition-all duration-300 shadow-md">
                
                {/* Tape seal top right */}
                <div className="absolute -top-3 right-6 w-16 h-5 tape-highlight rotate-[12deg] shadow-sm" />
                
                {/* Stamp mark */}
                <div className="absolute -top-1.5 -left-1 text-4xl text-clay/10 pointer-events-none select-none">
                  🧭
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between items-baseline">
                    <span className="font-mono text-[9px] uppercase tracking-wider text-[#aa9570]">STAMP LOG No. 44</span>
                    <span className="text-[10px] font-semibold font-mono text-stone-400">2026</span>
                  </div>

                  <p className="font-serif text-sm italic text-neutral-700 leading-relaxed">
                    &ldquo;From First Dates to Far Away Places.&rdquo;
                  </p>

                  <p className="font-cursive text-3xl text-clay text-right leading-none -mt-2">
                    Every journey tells a story.
                  </p>

                  {/* Cute retro tiny envelope design drawing with css */}
                  <div className="pt-3 border-t border-dashed border-stone-200 flex justify-between items-center text-[10px] font-mono text-stone-400">
                    <span>CO-PILOT MATCH ADVISORY</span>
                    <span className="text-[12px]">✉️</span>
                  </div>
                </div>
              </div>

              {/* Cozy campfire lake stargaze polaroid */}
              <PolaroidCard
                id="cozy-campfire-card"
                src="https://images.unsplash.com/photo-1470240731273-7821a6eeb6bd?auto=format&fit=crop&w=600&q=80"
                alt="Couple stargazing near cozy campfire by lake"
                title="Different places."
                rotation="rotate-[4deg]"
                taped={true}
                badge="Swiss Stars"
              >
                <span className="font-cursive text-[#c86b59] text-xl leading-none block -mt-1">
                  Stronger connections.
                </span>
              </PolaroidCard>

              {/* Decorative wax seal stamp graphic */}
              <div className="w-16 h-16 rounded-full border-2 border-dashed border-clay/35 rotate-[-12deg] flex items-center justify-center pointer-events-none opacity-85 select-none">
                <div className="w-13 h-13 rounded-full bg-clay/10 border-2 border-[#c86b59]/25 flex items-center justify-center text-center">
                  <span className="font-mono text-[7px] text-clay leading-none font-bold">ADVENTURE<br/>AWAITS</span>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* 3. LOVOYA LIVING DYNAMIC PROFILE & DISCOVERY HUB */}
        <section id="lovoya-profile-system-section" className="py-8 scroll-mt-20">
          <LovoyaProfileSystem />
        </section>

        {/* 4. INTERACTIVE PILOT SETUP & MATCH SIMULATOR dashboard */}
        <section className="py-6 px-4 md:px-8">
          <MatchDashboard />
        </section>

        {/* 4. THE DUO WANDERLUST BUCKET BOARD */}
        <section className="py-6 px-4 md:px-8">
          <BucketList />
        </section>

        {/* 5. GUESTBOOK TESTIMONIAL COLLAGE */}
        <section className="py-12 px-4 md:px-8 bg-[#f5f1e8]/30 max-w-6xl mx-auto rounded-3xl border border-stone-200/50 my-10" id="guestbook">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Info Column */}
            <div className="lg:col-span-5 space-y-4">
              <span className="font-mono text-xs text-clay tracking-widest uppercase block">COMMUNITY VOWS</span>
              <h3 className="font-serif text-3xl text-neutral-900 leading-tight">Shared Travel Lovoya Memoirs</h3>
              <p className="text-sm text-neutral-600 leading-relaxed">
                Our database coordinates explorers who joined their gear bags together. Here is a handful of travelers who successfully found their co-pilot.
              </p>

              {/* Interactive Story Guestbook Submission Form */}
              <form onSubmit={submitGuestStory} className="bg-white p-5 rounded-2xl border border-stone-200/60 shadow-sm space-y-4 pt-4 mt-6">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-neutral-800 block border-b pb-2">
                  ✍️ Add Your Lovoya Success Story
                </span>
                
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[9px] font-mono text-stone-400 uppercase mb-1">Couple Names</label>
                    <input
                      type="text"
                      required
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      placeholder="E.g. Jack & Rose"
                      className="w-full bg-stone-50 border border-stone-200 rounded-md px-2.5 py-1.5 text-xs text-neutral-800 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[9px] font-mono text-stone-400 uppercase mb-1">Destination Met</label>
                    <input
                      type="text"
                      required
                      value={guestDest}
                      onChange={(e) => setGuestDest(e.target.value)}
                      placeholder="E.g. Venice, Italy"
                      className="w-full bg-stone-50 border border-stone-200 rounded-md px-2.5 py-1.5 text-xs text-neutral-800 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[9px] font-mono text-stone-400 uppercase mb-1">Your Travel Memoir</label>
                  <textarea
                    required
                    value={guestReview}
                    onChange={(e) => setGuestReview(e.target.value)}
                    placeholder="Describe how the stars and flight gates brought you together..."
                    rows={2.5}
                    className="w-full bg-stone-50 border border-stone-200 rounded-md px-2.5 py-1.5 text-xs text-neutral-800 focus:outline-none"
                  />
                </div>

                <div className="flex justify-between items-center">
                  <div className="flex gap-1.5">
                    {(['stamped', 'cherished', 'wild'] as const).map((tag) => (
                      <button
                        key={tag}
                        type="button"
                        onClick={() => setGuestSticker(tag)}
                        className={`text-[9.5px] font-mono px-2 py-0.5 rounded border capitalize ${
                          guestSticker === tag ? 'bg-clay text-white border-clay' : 'bg-stone-50 text-stone-500'
                        }`}
                      >
                        {tag}
                      </button>
                    ))}
                  </div>
                  <button
                    type="submit"
                    className="bg-clay text-white font-semibold text-xs py-1.5 px-4 rounded-md hover:bg-clay/90 hover:shadow"
                  >
                    Post Story
                  </button>
                </div>
              </form>

              {submittedStory && (
                <div className="text-xs bg-emerald-50 border border-emerald-200 text-emerald-700 p-2.5 rounded-lg text-center font-semibold">
                  🏵️ Memoir posted! Story added to page ledger.
                </div>
              )}
            </div>

            {/* Right slider Polaroid Column */}
            <div className="lg:col-span-7 flex flex-col items-center justify-center">
              <div className="relative w-full max-w-md">
                
                {/* Tape highlight */}
                <div className="absolute -top-6 left-1/3 w-28 h-6 tape-highlight rotate-[-3deg] z-10" />

                <div className="bg-white p-6 pb-8 border border-stone-200/80 rounded-2xl shadow-xl space-y-6">
                  {/* Slider controls internally */}
                  <div className="flex justify-between items-center text-xs text-stone-400 font-mono">
                    <span>PILOT DIARY {activeGuestIdx + 1} OF {guestEntries.length}</span>
                    <div className="flex gap-1">
                      <button onClick={prevGuest} className="p-1 hover:text-clay transition-colors"><ChevronLeft className="w-4 h-4" /></button>
                      <button onClick={nextGuest} className="p-1 hover:text-clay transition-colors"><ChevronRight className="w-4 h-4" /></button>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <img
                      src={guestEntries[activeGuestIdx].avatar}
                      alt={guestEntries[activeGuestIdx].couple}
                      referrerPolicy="no-referrer"
                      className="w-14 h-14 rounded-full object-cover border-2 border-stone-100 shadow-inner"
                    />
                    <div>
                      <h4 className="font-serif text-lg leading-tight text-neutral-900">{guestEntries[activeGuestIdx].couple}</h4>
                      <p className="text-xs text-[#8c9462] flex items-center gap-1 font-mono mt-0.5">
                        <MapPin className="w-3 h-3 text-clay shrink-5" /> {guestEntries[activeGuestIdx].dest}
                      </p>
                    </div>
                  </div>

                  <p className="font-serif text-sm italic text-neutral-700 leading-relaxed">
                    &ldquo;{guestEntries[activeGuestIdx].text}&rdquo;
                  </p>

                  <div className="flex justify-between items-center border-t border-stone-100 pt-4 text-xs font-mono">
                    <span className="text-[#aa9570] tracking-wide uppercase font-bold bg-[#faf6f0] px-2.5 py-1 rounded">
                      🏵️ STATUS: {guestEntries[activeGuestIdx].tag}
                    </span>
                    <span className="text-stone-400">
                      VOWED: {guestEntries[activeGuestIdx].date}
                    </span>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </section>

      </main>

      {/* 6. BOTTOM DARK SLATE SECTION */}
      <footer className="bg-[#13242c] text-[#f4eee1] pt-14 pb-14 relative z-20" id="footer-section">
        
        {/* Torn paper transition at the top */}
        <div className="absolute top-[-10px] inset-x-0 h-[12px] bg-[#13242c] torn-paper-top pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-12 text-center md:text-left items-start pb-8">
          
          {/* Brand Col */}
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center justify-center md:justify-start gap-1">
              <Heart className="w-5 h-5 text-clay fill-clay/40 text-rose-400" />
              <span className="font-serif font-black text-2xl tracking-wide uppercase text-white">LOVOYA</span>
            </div>
            
            <p className="text-neutral-400 text-xs leading-relaxed max-w-sm">
              The premium matchmaking and collaborative adventure tool designed for couples who carry identical luggage types and chase warm local horizons together.
            </p>

            <span className="text-[10px] text-stone-500 font-mono block">© 2026 LOVOYA OFFICIAL. LANDING COMPOSITION BY GRAPHICS CO.</span>
          </div>

          {/* Quick Links Col */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="font-serif font-bold text-sm tracking-widest text-[#e3957a] uppercase">EXPLORE PORTALS</h4>
            <div className="grid grid-cols-2 gap-2 text-xs font-mono text-neutral-400">
              <button onClick={() => scrollToId('top-page')} className="hover:text-[#f4eee1] text-left">The Boarding</button>
              <button onClick={() => scrollToId('interactive-hub')} className="hover:text-[#f4eee1] text-left">Duo Matcher</button>
              <button onClick={() => scrollToId('bucket-list')} className="hover:text-[#f4eee1] text-left">Wanderlust Ledger</button>
              <button onClick={() => scrollToId('guestbook')} className="hover:text-[#f4eee1] text-left">Community Ledger</button>
            </div>
          </div>

          {/* Core Values/Credits */}
          <div className="md:col-span-4 space-y-4 flex flex-col items-center md:items-start">
            <span className="font-serif text-xs text-stone-400 block tracking-[0.25em] uppercase text-[#e0cb9f]">LOVOYA MANIFESTO</span>
            
            <p className="text-[11px] italic text-[#aa9570] font-mono leading-relaxed max-w-xs">
              &ldquo;Life is not compiled by stamps, nor counting kilometers. Genuine adventure is when two gaze points finally synchronize onto the same distant sunrise.&rdquo;
            </p>

            <div className="pt-2 flex items-center justify-center gap-1.5">
              <Bookmark className="w-4 h-4 text-clay" />
              <span className="text-[9px] font-mono text-stone-400">SECURE MATCHMAKING PLATFORM v2.5</span>
            </div>
          </div>
        </div>

        {/* 7. APP DOWNLOADING PARCHMENT STRIP - Replicating footer elements */}
        <div className="max-w-4xl mx-auto px-4 mt-8">
          <div className="bg-[#FAF8F5] text-stone-900 px-6 py-8 rounded-2xl shadow-xl border border-stone-300 relative overflow-hidden text-center">
            
            {/* Paper notches edges styling */}
            <div className="absolute left-[-10px] top-1/2 -translate-y-1/2 w-4 h-4 bg-[#13242c] rounded-full border-r border-stone-300" />
            <div className="absolute right-[-10px] top-1/2 -translate-y-1/2 w-4 h-4 bg-[#13242c] rounded-full border-l border-stone-300" />
            
            <h3 className="font-cursive text-3.5xl text-clay leading-none">Your next adventure</h3>
            <p className="font-mono text-xs font-bold text-neutral-800 tracking-widest uppercase mt-1 mb-5">
              COULD CHANGE EVERYTHING.
            </p>

            <button 
              onClick={() => {
                scrollToId('interactive-hub');
                alert('Welcome to the interactive cockpit below! Setup your name, select your archetype config, and scan partner matches!');
              }}
              className="bg-clay hover:bg-clay/95 text-[#f4eee1] font-mono text-xs tracking-widest uppercase py-3 px-8 rounded-lg cursor-pointer transition-transform hover:scale-[1.02] shadow-md hover:shadow-lg inline-flex items-center gap-1.5"
            >
              JOIN LOVOYA TODAY <Heart className="w-3.5 h-3.5 fill-current" />
            </button>

            {/* App Store Download section */}
            <div className="mt-8 pt-6 border-t border-stone-200/80 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-mono text-stone-500">
              <div className="flex items-center gap-3">
                <span className="text-[10px] tracking-wider uppercase font-bold text-stone-400">AVAILABLE ON:</span>
                <div className="flex gap-2">
                  <button className="flex items-center gap-1.5 bg-neutral-900 text-[#FAF8F5] px-3 py-1.5 rounded hover:bg-neutral-800 transition-colors text-[10px]">
                    <Apple className="w-3 h-3 fill-current" /> AppStore
                  </button>
                  <button className="flex items-center gap-1.5 bg-neutral-900 text-[#FAF8F5] px-3 py-1.5 rounded hover:bg-neutral-800 transition-colors text-[10px]">
                    <PlaySquare className="w-3 h-3 text-clay shrink-0" /> GooglePlay
                  </button>
                </div>
              </div>

              {/* Social icons */}
              <div className="flex items-center gap-3">
                <span className="text-[10px] font-bold text-stone-400 uppercase">FOLLOW US:</span>
                <div className="flex gap-2">
                  <a href="https://instagram.com/lovoya.official" target="_blank" rel="noopener noreferrer" className="p-1.5 hover:bg-stone-200 rounded-full text-stone-600 transition-colors">
                    <Instagram className="w-4 h-4" />
                  </a>
                  <a href="https://facebook.com/lovoya.official" target="_blank" rel="noopener noreferrer" className="p-1.5 hover:bg-stone-200 rounded-full text-stone-600 transition-colors">
                    <Facebook className="w-4 h-4" />
                  </a>
                  <button onClick={() => alert('Official Lovoya TikTok handle: @lovoya.official')} className="p-1.5 hover:bg-stone-200 rounded-full text-stone-600 transition-colors text-xs font-bold font-mono">
                    🎵
                  </button>
                </div>
              </div>
            </div>

          </div>
        </div>

      </footer>

    </div>
  );
}
