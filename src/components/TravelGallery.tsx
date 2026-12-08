import { useEffect, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { TRAVEL_ENTRIES, TravelCategory, TravelEntry } from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';

const FILTER_OPTIONS: { id: TravelCategory; label: string }[] = [
  { id: 'all', label: 'All Journeys' },
  { id: 'mountains', label: 'Mountains' },
  { id: 'coastal', label: 'Coastal' },
];

export function TravelGallery() {
  const [activeFilter, setActiveFilter] = useState<TravelCategory>('all');
  const [selectedEntry, setSelectedEntry] = useState<TravelEntry | null>(null);

  const filteredEntries =
    activeFilter === 'all'
      ? TRAVEL_ENTRIES
      : TRAVEL_ENTRIES.filter((entry) => entry.category === activeFilter);

  useEffect(() => {
    if (!selectedEntry) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedEntry(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedEntry]);

  return (
    <section id="travel" className="py-20 md:py-28 bg-white border-t border-stone-200">
      <div className="max-w-6xl mx-auto px-6 space-y-10">
        {/* Section header + Interactive Filter Tabs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-medium tracking-wider uppercase text-stone-500">
              Travel Chronicles
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-[#111110] text-balance">
              Field notes from mountain ridges, quiet coasts, and old towns.
            </h2>
          </div>

          {/* Functional filter segmented control */}
          <div
            role="tablist"
            aria-label="Filter travel dispatches"
            className="inline-flex items-center gap-1 p-1 bg-[#F4F3EF] rounded-lg self-start md:self-auto"
          >
            {FILTER_OPTIONS.map((option) => {
              const isSelected = activeFilter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(option.id)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
                    isSelected
                      ? 'bg-white text-[#111110] shadow-sm'
                      : 'text-stone-600 hover:text-[#111110]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Media-first Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEntries.map((entry, index) => {
            const isFeatured = activeFilter === 'all' && index === 0;
            return (
              <button
                key={entry.id}
                type="button"
                onClick={() => setSelectedEntry(entry)}
                className={`group text-left relative overflow-hidden rounded-2xl border border-stone-200 bg-[#F4F3EF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
                  isFeatured ? 'md:col-span-2 lg:col-span-2 aspect-[16/10]' : 'aspect-[4/3]'
                }`}
              >
                <ResilientImage
                  src={entry.image}
                  alt={`${entry.title} in ${entry.location}`}
                  fallbackTitle={entry.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                {/* Measured contrast scrim for legible overlay text */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

                <div className="absolute inset-x-0 bottom-0 p-6 flex items-end justify-between gap-4">
                  <div className="space-y-1">
                    <div className="text-xs text-stone-300 flex items-center gap-2">
                      <span>{entry.location}</span>
                      <span aria-hidden="true">·</span>
                      <span>{entry.date}</span>
                    </div>
                    <h3 className="font-display text-xl md:text-2xl font-semibold text-white">
                      {entry.title}
                    </h3>
                    <p className="text-xs text-stone-300 font-mono">
                      {entry.camera}
                    </p>
                  </div>
                  <span className="p-2 rounded-lg bg-white/15 text-white backdrop-blur-sm group-hover:bg-[#2563EB] transition-colors shrink-0">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      {selectedEntry && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 md:p-8"
          onClick={() => setSelectedEntry(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl border border-stone-200"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedEntry(null)}
              aria-label="Close travel lightbox"
              className="absolute top-4 right-4 z-10 p-2.5 rounded-lg bg-black/70 text-white hover:bg-black transition-colors focus-visible:outline-2 focus-visible:outline-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-12">
              <div className="md:col-span-7 bg-stone-100">
                <ResilientImage
                  src={selectedEntry.image}
                  alt={selectedEntry.title}
                  fallbackTitle={selectedEntry.title}
                  className="w-full h-full max-h-[65vh] object-cover"
                />
              </div>
              <div className="md:col-span-5 p-6 md:p-8 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="text-xs text-stone-500 flex items-center gap-2">
                    <span>{selectedEntry.region}</span>
                    <span aria-hidden="true">·</span>
                    <span>{selectedEntry.date}</span>
                  </div>
                  <h3
                    id="lightbox-title"
                    className="font-display text-2xl font-semibold text-[#111110]"
                  >
                    {selectedEntry.title}
                  </h3>
                  <p className="text-sm text-stone-600 leading-relaxed">
                    {selectedEntry.story}
                  </p>
                </div>

                <div className="pt-4 border-t border-stone-200 space-y-1 text-xs text-stone-500">
                  <div className="font-medium text-[#111110]">
                    {selectedEntry.location}
                  </div>
                  <div className="font-mono">{selectedEntry.camera}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
