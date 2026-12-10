import { useState } from 'react';
import { Calendar, ChevronDown, Clock, MapPin } from 'lucide-react';
import type { GalleryItem, PublicBootstrapData } from '../types/lms';
import { GENERATED_ASSETS } from '../types/lms';
import { SafeImage } from '../components/SafeImage';
import { BubbleCard, FloatingSphere, GlassModal } from '../components/glass';

interface CampusPageProps {
  data: PublicBootstrapData;
}

export function CampusPage({ data }: CampusPageProps) {
  const { events, gallery, faqs } = data;
  const [galleryCategory, setGalleryCategory] = useState('All');
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryItem | null>(null);
  const [openFaqId, setOpenFaqId] = useState<number | null>(faqs[0]?.id ?? null);

  const galleryCategories = ['All', ...Array.from(new Set(gallery.map((g) => g.category)))];
  const filteredGallery =
    galleryCategory === 'All' ? gallery : gallery.filter((g) => g.category === galleryCategory);

  return (
    <div className="relative overflow-hidden">
      <FloatingSphere
        size={160}
        variant="drift"
        tint="ice"
        className="absolute -top-12 -right-10 opacity-40 hidden lg:block"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-16">
        {/* Events & Seminars */}
        <section className="space-y-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#0B63F6] dark:text-[#B9E5FF]">Academic Calendar</p>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#071B49] dark:text-white mt-1">
              Events, Technical Seminars &amp; Workshops
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-2">
              Hands-on workshops, live demonstrations, and career seminars hosted across our Faridabad campuses.
            </p>
          </div>

          {events.length === 0 ? (
            <BubbleCard className="p-8 text-sm text-slate-600 dark:text-slate-300">
              No upcoming seminars scheduled right now. Check back soon or contact our campus desk for the upcoming workshop calendar.
            </BubbleCard>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {events.map((ev) => (
                <article key={ev.id} className="bubble-card bubble-card-hover rounded-3xl overflow-hidden flex flex-col">
                  <div className="aspect-[16/9] w-full overflow-hidden bg-[#071B49]">
                    <SafeImage
                      src={ev.imageUrl || GENERATED_ASSETS.seminarHall}
                      alt={ev.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-[#B9E5FF]/80">
                        <span className="font-semibold text-[#B58218] dark:text-[#F4CE6A]">{ev.category}</span>
                        {ev.isDemo && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>Demonstration Event</span>
                          </>
                        )}
                      </div>
                      <h2 className="font-display text-xl font-bold text-[#071B49] dark:text-white">
                        {ev.title}
                      </h2>
                      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {ev.description}
                      </p>
                    </div>
                    <div className="pt-4 border-t border-[#071B49]/10 dark:border-[#B9E5FF]/15 space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
                      <p className="flex items-center gap-2 font-mono-tabular">
                        <Calendar className="w-3.5 h-3.5 text-[#258BFF] dark:text-[#B9E5FF]" />
                        <span>{ev.eventDate}</span>
                        <Clock className="w-3.5 h-3.5 text-[#D9AD45] ml-2" />
                        <span>{ev.eventTime}</span>
                      </p>
                      <p className="flex items-center gap-2">
                        <MapPin className="w-3.5 h-3.5 text-[#258BFF] dark:text-[#B9E5FF]" />
                        <span>{ev.location}</span>
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* Photo Gallery */}
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold text-[#0B63F6] dark:text-[#B9E5FF]">Campus Life &amp; Labs</p>
              <h2 className="font-display text-3xl font-bold text-[#071B49] dark:text-white mt-1">
                Institute Photo Gallery
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {galleryCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setGalleryCategory(cat)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                    galleryCategory === cat ? 'liquid-btn-primary' : 'liquid-btn-glass'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredGallery.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedPhoto(item)}
                className="group text-left bubble-card bubble-card-hover rounded-3xl overflow-hidden cursor-pointer"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#071B49]">
                  <SafeImage
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-300"
                  />
                </div>
                <div className="p-4 space-y-1">
                  <p className="text-xs text-[#0B63F6] dark:text-[#B9E5FF] font-semibold">
                    {item.category}
                  </p>
                  <h3 className="font-display text-sm font-bold text-[#071B49] dark:text-white">
                    {item.title}
                  </h3>
                  {item.caption && (
                    <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2">
                      {item.caption}
                    </p>
                  )}
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Frequently Asked Questions */}
        <section className="space-y-6 max-w-4xl">
          <div>
            <p className="text-xs font-semibold text-[#0B63F6] dark:text-[#B9E5FF]">Common Questions</p>
            <h2 className="font-display text-3xl font-bold text-[#071B49] dark:text-white mt-1">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {faqs.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id} className="bubble-card rounded-2xl overflow-hidden">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <span className="font-display text-sm sm:text-base font-semibold text-[#071B49] dark:text-white">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#258BFF] dark:text-[#B9E5FF] shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-sm text-slate-600 dark:text-slate-300 leading-relaxed border-t border-[#071B49]/8 dark:border-[#B9E5FF]/12 pt-3">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Liquid Glass Gallery Lightbox */}
        <GlassModal
          open={selectedPhoto !== null}
          onClose={() => setSelectedPhoto(null)}
          title={selectedPhoto?.title || 'Campus Photo'}
          subtitle={selectedPhoto?.category}
          maxWidthClass="max-w-3xl"
        >
          {selectedPhoto && (
            <div className="space-y-4">
              <div className="aspect-[16/10] w-full rounded-2xl overflow-hidden bg-[#030B20]">
                <SafeImage
                  src={selectedPhoto.imageUrl}
                  alt={selectedPhoto.title}
                  className="w-full h-full object-contain"
                />
              </div>
              {selectedPhoto.caption && (
                <p className="text-sm text-slate-600 dark:text-slate-300">{selectedPhoto.caption}</p>
              )}
            </div>
          )}
        </GlassModal>
      </div>
    </div>
  );
}
