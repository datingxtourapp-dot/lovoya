import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { DuoBucketItem } from '../types';
import { Heart, Check, Plus, Trash, Globe, MapPin, Sparkles, Smile, RefreshCw } from 'lucide-react';

const PRESETS: Omit<DuoBucketItem, 'id'>[] = [
  { title: 'Watch hot air balloons over Cappadocia at dawn', category: 'nature', completed: true, sticker: 'plane' },
  { title: 'Rent a white moped and drift around Aegean roads', category: 'adventure', completed: false },
  { title: 'Book a private cave pool suite overlooking Santorini caldera', category: 'romantic', completed: true, sticker: 'heart' },
  { title: 'Share a hot thermos coffee next to Mount Fitz Roy glaciers', category: 'adventure', completed: false },
  { title: 'Get caught in a sudden warm summer rain in historic Rome', category: 'romantic', completed: false },
  { title: 'Order al-fresco pasta on Amalfi cliffs by candlelight', category: 'food', completed: false },
  { title: 'Stargaze inside a glass geodesic dome nested in pine orchards', category: 'nature', completed: false },
];

export default function BucketList() {
  const [items, setItems] = useState<DuoBucketItem[]>(() => 
    PRESETS.map((p, idx) => ({ ...p, id: `preset-${idx}` }))
  );
  const [newItemText, setNewItemText] = useState('');
  const [newItemCategory, setNewItemCategory] = useState<'nature' | 'adventure' | 'romantic' | 'food'>('romantic');
  const [stampSelection, setStampSelection] = useState<'heart' | 'stamp' | 'star' | 'plane'>('heart');

  // AI suggestions states
  const [aiLocation, setAiLocation] = useState('Kyoto, Japan');
  const [aiLoading, setAiLoading] = useState(false);

  const handleGenerateAiExperiences = async () => {
    if (!aiLocation.trim()) return;
    setAiLoading(true);
    try {
      const response = await fetch('/api/suggest-experiences', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          destination: aiLocation,
          vibeFocus: 'highly romantic, off-beaten, cozy, spontaneous adventures'
        })
      });
      if (response.ok) {
        const data = await response.json();
        if (Array.isArray(data) && data.length > 0) {
          const loaded = data.map((x: any, idx: number) => ({
            id: `ai-suggest-${Date.now()}-${idx}`,
            title: x.title,
            category: x.category || 'romantic',
            completed: false,
            custom: true,
            sticker: x.sticker
          }));
          setItems(prev => [...loaded, ...prev]);
          return;
        }
      }
      throw new Error("Local fallback");
    } catch (err) {
      const fallbackItems = [
        { id: `ai-suggest-fb-1-${Date.now()}`, title: `Find the warm hidden lantern shrine in ${aiLocation}`, category: 'romantic' as const, completed: false, custom: true },
        { id: `ai-suggest-fb-2-${Date.now()}`, title: `Order hot local truffle splits during a warm valley drizzle in ${aiLocation}`, category: 'food' as const, completed: false, custom: true },
        { id: `ai-suggest-fb-3-${Date.now()}`, title: `Scale a high observation cliff to sketch peak horizons in ${aiLocation}`, category: 'adventure' as const, completed: false, custom: true },
        { id: `ai-suggest-fb-4-${Date.now()}`, title: `Pitch a soft linen blanket under star patterns in ${aiLocation}`, category: 'nature' as const, completed: false, custom: true }
      ];
      setItems(prev => [...fallbackItems, ...prev]);
    } finally {
      setAiLoading(false);
    }
  };

  const toggleItem = (id: string) => {
    setItems(prev => prev.map(item => {
      if (item.id === id) {
        const nextCompleted = !item.completed;
        return {
          ...item,
          completed: nextCompleted,
          sticker: nextCompleted ? stampSelection : undefined
        };
      }
      return item;
    }));
  };

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItemText.trim()) return;
    
    const newItem: DuoBucketItem = {
      id: `custom-${Date.now()}`,
      title: newItemText.trim(),
      category: newItemCategory,
      completed: false,
      custom: true,
    };
    
    setItems(prev => [newItem, ...prev]);
    setNewItemText('');
  };

  const deleteItem = (id: string) => {
    setItems(prev => prev.filter(item => item.id !== id));
  };

  const completedCount = items.filter(i => i.completed).length;
  const progressPercent = items.length ? Math.round((completedCount / items.length) * 100) : 0;

  return (
    <div className="max-w-4xl mx-auto my-16 p-6 md:p-8 bg-parchment rounded-3xl border border-stone-200/80 shadow-md relative" id="bucket-list">
      
      {/* Notebook Rings Styling */}
      <div className="absolute top-[-10px] left-10 right-10 flex justify-between pointer-events-none z-10">
        {[...Array(8)].map((_, i) => (
          <div key={i} className="flex flex-col items-center">
            <div className="w-4 h-6 bg-stone-300 rounded-full border border-stone-400/60" />
            <div className="w-1.5 h-4 bg-stone-800 -mt-1 rounded-full opacity-70" />
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-6">
        {/* Notebook Main Sheet */}
        <div className="md:col-span-8 bg-white p-6 rounded-2xl polaroid-shadow border border-stone-200/50 relative overflow-hidden">
          
          {/* Notebook line backing */}
          <div className="absolute inset-0 bg-[linear-gradient(#f1eedb_1px,transparent_1px)] bg-[size:100%_2.25rem] opacity-35 pointer-events-none mt-[4.5rem]" />

          <div className="relative z-10">
            <div className="flex justify-between items-start mb-6 border-b border-stone-100 pb-4">
              <div>
                <span className="font-mono text-xs text-clay tracking-widest uppercase">JOURNAL LOG</span>
                <h3 className="font-serif text-2xl text-neutral-900 flex items-center gap-2 mt-0.5">
                  <Globe className="w-5 h-5 text-[#8c9462]" /> Duo Adventure Board
                </h3>
                <p className="font-cursive text-lg text-neutral-500 mt-0.5">Bucket list ideas for two travelers</p>
              </div>
              <div className="text-right">
                <span className="font-mono text-[10px] text-stone-400">SYNC STATE: OK</span>
                <span className="block text-xs font-mono font-bold text-neutral-700 bg-stone-100 px-2.5 py-1 rounded-md mt-1">
                  🐾 {completedCount}/{items.length} STAMPED
                </span>
              </div>
            </div>

            {/* Bucket List Items */}
            <div className="space-y-1.5 max-h-[380px] overflow-y-auto pr-2">
              <AnimatePresence initial={false}>
                {items.map((item) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 30 }}
                    className="flex items-center justify-between py-2 group border-b border-light-200/10 min-h-[48px]"
                  >
                    <div className="flex items-start gap-3 flex-1 select-none cursor-pointer" onClick={() => toggleItem(item.id)}>
                      {/* Interactive Custom Checkbox */}
                      <div className={`w-5.5 h-5.5 rounded-md border flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                        item.completed 
                          ? 'bg-clay border-clay text-white shadow-sm' 
                          : 'border-stone-300 hover:border-stone-500 bg-stone-50/50'
                      }`}>
                        {item.completed && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                      </div>

                      <div className="flex-1 relative">
                        <span className={`text-[13px] md:text-sm font-serif leading-relaxed block ${
                          item.completed ? 'line-through text-stone-400 decoration-clay/40' : 'text-neutral-800'
                        }`}>
                          {item.title}
                        </span>
                        
                        {/* Tags inline */}
                        <div className="flex items-center gap-2 mt-1">
                          <span className={`text-[9px] font-mono uppercase px-1.5 py-0.2 rounded-sm border ${
                            item.category === 'romantic' ? 'bg-rose-50 border-rose-100 text-rose-600' :
                            item.category === 'adventure' ? 'bg-emerald-50 border-emerald-100 text-emerald-600' :
                            item.category === 'nature' ? 'bg-sky-50 border-sky-100 text-sky-600' :
                            'bg-amber-50 border-amber-100 text-amber-600'
                          }`}>
                            {item.category}
                          </span>
                          {item.custom && (
                            <span className="text-[9px] font-mono bg-stone-100 text-stone-500 px-1 py-0.2 rounded border">
                              User Idea
                            </span>
                          )}
                        </div>
                        
                        {/* Digital Sticker Stamp overlays */}
                        {item.completed && item.sticker && (
                          <motion.div
                            initial={{ scale: 2.2, rotate: -25, opacity: 0 }}
                            animate={{ scale: 1, rotate: 12, opacity: 0.85 }}
                            className="absolute right-6 -top-4 pointer-events-none select-none z-10"
                          >
                            <div className="bg-transparent border-2 border-dashed border-clay/60 px-2 py-0.5 rounded text-clay text-[9px] font-mono leading-none flex items-center gap-1 bg-white/90 shadow-sm rotate-[12deg]">
                              {item.sticker === 'heart' && <Heart className="w-2.5 h-2.5 fill-clay text-clay" />}
                              {item.sticker === 'plane' && <Sparkles className="w-2.5 h-2.5 text-amber-500" />}
                              {item.sticker === 'star' && <span className="text-amber-500">★</span>}
                              <span className="font-bold tracking-widest text-[8px]">LOVOYA</span>
                            </div>
                          </motion.div>
                        )}
                      </div>
                    </div>

                    {/* Delete Item button */}
                    {item.custom && (
                      <button
                        onClick={() => deleteItem(item.id)}
                        className="text-stone-300 hover:text-red-500 p-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
                        title="Delete bucket item"
                      >
                        <Trash className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* SIDE SHEET: Custom Entry form + Stamp palette */}
        <div className="md:col-span-4 space-y-6">
          
          {/* AI Generator module */}
          <div className="bg-amber-50/50 p-5 rounded-2xl border border-amber-200/50 shadow-sm space-y-3">
            <h4 className="font-serif text-[15px] text-amber-900 font-bold flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-amber-600 animate-spin" style={{ animationDuration: '10s' }} /> AI Experience Finder
            </h4>
            <p className="text-[10.5px] text-amber-800 leading-relaxed">
              Let Gemini suggest custom secret checkpoints to enrich your board! Type any destination below:
            </p>
            <div className="space-y-2">
              <input
                type="text"
                value={aiLocation}
                onChange={(e) => setAiLocation(e.target.value)}
                placeholder="E.g. Switzerland, Rome, Kyoto..."
                className="w-full bg-white border border-stone-200 rounded-lg px-2.5 py-1.5 text-xs focus:outline-none focus:border-amber-500 text-neutral-800"
              />
              <button
                type="button"
                onClick={handleGenerateAiExperiences}
                disabled={aiLoading}
                className="w-full bg-amber-600 hover:bg-amber-700 text-white text-[11px] font-mono tracking-wider uppercase py-2 rounded-lg cursor-pointer transition-all flex items-center justify-center gap-1.5 font-bold"
              >
                {aiLoading ? (
                  <>
                    <RefreshCw className="w-3 h-3 animate-spin" />
                    Generating checkpoints...
                  </>
                ) : (
                  <>
                    Suggest 4 secrets ✨
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="bg-white/80 p-5 rounded-2xl border border-stone-200/60 shadow-sm">
            <h4 className="font-serif text-[15px] text-neutral-800 font-bold mb-3 flex items-center gap-1.5">
              <Plus className="w-4 h-4 text-clay" /> Append Adventure
            </h4>
            
            <form onSubmit={handleAddItem} className="space-y-4">
              <div>
                <label className="block text-[10px] font-mono text-stone-400 uppercase tracking-wider mb-1">Your bucket list idea</label>
                <textarea
                  required
                  value={newItemText}
                  onChange={(e) => setNewItemText(e.target.value)}
                  placeholder="E.g. Camp by the Swedish fjords at midnight..."
                  rows={2}
                  className="w-full bg-stone-50 border border-stone-200 rounded-lg px-2.5 py-2 text-xs focus:outline-none focus:border-clay focus:bg-white text-neutral-800 placeholder-stone-400"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono text-stone-400 uppercase tracking-wider mb-1">Category</label>
                <div className="grid grid-cols-2 gap-1.5 text-xs text-stone-600">
                  {(['romantic', 'adventure', 'nature', 'food'] as const).map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setNewItemCategory(cat)}
                      className={`py-1.5 border px-2 rounded-lg text-left capitalize truncate cursor-pointer transition-colors ${
                        newItemCategory === cat 
                          ? 'border-clay/60 bg-clay/5 text-clay font-medium' 
                          : 'border-stone-200 bg-stone-50/50 hover:bg-stone-100'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-neutral-900 hover:bg-neutral-800 text-white text-xs font-mono tracking-wider uppercase py-2 rounded-lg cursor-pointer transition-all"
              >
                STICK TO BOARD
              </button>
            </form>
          </div>

          {/* Stamp Wax Seal Selector */}
          <div className="bg-white/80 p-5 rounded-2xl border border-stone-200/60 shadow-sm space-y-3.5">
            <div>
              <h4 className="font-serif text-[15px] font-bold text-neutral-800">Wax seal stamp kit</h4>
              <p className="text-[11px] text-neutral-400 leading-normal">
                Choose the digital stamp that imprints onto checked tasks as you make progress together:
              </p>
            </div>

            <div className="grid grid-cols-4 gap-2">
              {[
                { id: 'heart', icon: '❤️', label: 'Heart' },
                { id: 'stamp', icon: '🏵️', label: 'Seal' },
                { id: 'star', icon: '⭐', label: 'Gold Star' },
                { id: 'plane', icon: '✈️', label: 'Ticket' }
              ].map((stamp) => (
                <button
                  key={stamp.id}
                  onClick={() => setStampSelection(stamp.id as any)}
                  className={`flex flex-col items-center justify-center p-2 rounded-xl border cursor-pointer transition-all ${
                    stampSelection === stamp.id 
                      ? 'border-clay bg-clay/5 ring-1 ring-clay/20' 
                      : 'border-stone-200 bg-stone-50/80 hover:bg-stone-100'
                  }`}
                >
                  <span className="text-xl leading-none">{stamp.icon}</span>
                  <span className="text-[8px] font-mono text-neutral-500 mt-1 leading-none">{stamp.label}</span>
                </button>
              ))}
            </div>

            {/* Travel meter progress */}
            <div className="pt-2 border-t border-stone-150 space-y-2">
              <div className="flex justify-between text-[10px] font-mono tracking-tight text-neutral-500">
                <span>EXPEDITION LEVEL</span>
                <span>{progressPercent}% COMPLETE</span>
              </div>
              <div className="h-2 bg-stone-200 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${progressPercent}%` }}
                  className="h-full bg-clay"
                />
              </div>
              <span className="text-[9px] italic text-[#aa9570] block leading-normal">
                {progressPercent === 100 ? '🗺️ Absolute Wanderlust Overlord! Ultimate co-pilots.' : 
                 progressPercent > 50 ? '🏕️ Mountain lodge rangers. Deep connections formed!' :
                 progressPercent > 0 ? '🚗 First road trip checkpoint crossed!' : '💼 Baggage checked. Ready for gate announcement.'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
