import React from 'react';
import { Calendar, Play } from 'lucide-react';
import { playSound } from '../utils/sound';

export default function TimelineSection({ timelineData, onSelectMedia }) {
  return (
    <section id="journey-timeline" className="relative py-28 px-6 max-w-6xl mx-auto">
      {/* Section Header */}
      <div className="text-center mb-24">
        <span className="section-tag">Chapter I — Timeline</span>
        <h2 className="section-heading">Eighteen Years in Chapters</h2>
        <p className="font-sans text-sm md:text-base text-[#CFCFCF]/70 max-w-xl mx-auto">
          Every scroll is turning another beautiful page of memories, milestones, and shared happiness.
        </p>
      </div>

      {/* Central Line */}
      <div className="relative">
        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-[#D4AF37]/10 via-[#D4AF37]/50 to-[#D4AF37]/10 -translate-x-1/2 hidden md:block" />

        {/* Timeline Items */}
        <div className="space-y-20 md:space-y-28">
          {timelineData.map((item, idx) => {
            const isEven = idx % 2 === 0;
            const isVideo = item.type === 'video';

            return (
              <div
                key={item.id}
                className={`relative flex flex-col ${
                  isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                } items-center gap-8 md:gap-16`}
              >
                {/* Node Center Marker */}
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 hidden md:flex items-center justify-center">
                  <div className="w-10 h-10 rounded-full bg-[#090909] border-2 border-[#D4AF37] flex items-center justify-center shadow-lg gold-glow-sm">
                    <div className="w-3 h-3 rounded-full bg-[#F7E7CE] animate-pulse" />
                  </div>
                </div>

                {/* Media Card Column */}
                <div className="w-full md:w-1/2">
                  <div
                    onClick={() => {
                      playSound('click');
                      if (onSelectMedia) {
                        onSelectMedia(
                          isVideo
                            ? { type: 'video', url: item.videoUrl || item.url, title: item.title, caption: item.memory }
                            : { type: 'image', url: item.image, title: item.title, caption: item.memory }
                        );
                      }
                    }}
                    onMouseEnter={() => playSound('hover')}
                    className="glass-panel glass-panel-hover p-3 sm:p-4 cursor-pointer group"
                  >
                    <div className="relative aspect-[4/3] rounded-xl overflow-hidden mb-4 border border-[#D4AF37]/20 bg-[#121214]">
                      {isVideo ? (
                        <>
                          <video
                            src={item.videoUrl || item.url}
                            poster={item.image}
                            muted
                            loop
                            playsInline
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                          />
                          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                            <div className="w-12 h-12 rounded-full bg-[#090909]/80 border border-[#D4AF37] flex items-center justify-center text-[#F7E7CE] group-hover:scale-110 transition-transform gold-glow-sm">
                              <Play className="w-5 h-5 fill-current ml-0.5" />
                            </div>
                          </div>
                        </>
                      ) : (
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                        />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />

                      <div className="absolute top-3 left-3 bg-[#090909]/80 backdrop-blur-md px-3 py-1 rounded-full border border-[#D4AF37]/30 text-xs text-[#F7E7CE] font-sans font-medium">
                        {item.category}
                      </div>
                    </div>

                    <div className="px-2">
                      <p className="font-serif italic text-sm text-[#D4AF37] mb-1">
                        "{item.quote}"
                      </p>
                    </div>
                  </div>
                </div>

                {/* Content Details Column */}
                <div className={`w-full md:w-1/2 ${isEven ? 'md:text-left' : 'md:text-right'}`}>
                  <div className={`inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#D4AF37] mb-2 ${isEven ? '' : 'md:flex-row-reverse'}`}>
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{item.year}</span>
                  </div>

                  <h3 className="font-serif text-2xl md:text-3xl font-light text-white mb-3">
                    {item.title}
                  </h3>

                  <p className="font-sans text-sm md:text-base text-[#CFCFCF]/80 leading-relaxed max-w-lg">
                    {item.memory}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
