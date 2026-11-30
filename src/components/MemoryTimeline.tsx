import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, X, ImageOff } from 'lucide-react';

export interface MemoryItem {
  step: string;
  era: string;
  title: string;
  caption: string;
  src: string;
  alt: string;
  objectPosition?: string;
}

const MEMORIES: MemoryItem[] = [
  {
    step: '01',
    era: 'Masa SMP',
    title: 'Foto SMP Sama Pupu',
    caption: 'Foto pertama bareng Pupu zaman seragam putih-biru sambil pose jempol ke bawah.',
    src: '/assets/aistudio/foto_SMP_ni_sama_pupu_c28ad6ed.jpg',
    alt: 'Foto selfie Riri dan Pupu saat masih SMP',
    objectPosition: 'object-center',
  },
  {
    step: '02',
    era: 'Kegiatan Sekolah',
    title: 'Kegiatan Sekolah (Kecapean)',
    caption: 'Momen kegiatan sekolah waktu Riri lagi kecapean—lucu banget ekspresinya.',
    src: '/assets/aistudio/foto_kegiatan_SMP_ni_17ba2227.jpg',
    alt: 'Putri Tri Khotijah (Riri) tampak kelelahan saat mengikuti kegiatan sekolah di SMP',
    objectPosition: 'object-top',
  },
  {
    step: '03',
    era: 'Kenangan Jalan Bareng',
    title: 'Jalan Hoodie Kembar Pertama',
    caption: 'Jalan pertama kali nie ye pake hoodie merah kembaran!',
    src: '/assets/aistudio/foto_jalan_pertama_kali_nie_ye_pake_hodie_kembar_1fd6daa4.jpg',
    alt: 'Riri dan Pupu berjalan bersama memakai hoodie merah kembar',
    objectPosition: 'object-center',
  },
  {
    step: '04',
    era: 'Kelulusan SMP',
    title: 'Wisuda & Lulus SMP',
    caption: 'Hari kelulusan SMP—pakai jas, kebaya, dan medali kelulusan bareng.',
    src: '/assets/aistudio/foto_lulus_smp_504526f5.jpg',
    alt: 'Foto kelulusan SMP Pupu memakai jas hitam dan Riri memakai kebaya merah muda',
    objectPosition: 'object-top',
  },
  {
    step: '05',
    era: 'Masuk SMA · 2024',
    title: 'MPLS SMAN 1 Bengkayang',
    caption: 'Foto MPLS first time bareng aowkwkw—babak baru masuk masa SMA.',
    src: '/assets/aistudio/foto_mpl_frost_time_sama_aowkwkw_1383dcdd.jpg',
    alt: 'Foto twibbon MPLS SMA N 1 Bengkayang tahun 2024',
    objectPosition: 'object-center',
  },
];

export function MemoryTimeline() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedIndex(null);
      } else if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % MEMORIES.length
        );
      } else if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + MEMORIES.length) % MEMORIES.length
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex]);

  const handleImageError = (step: string) => {
    setFailedImages((prev) => ({ ...prev, [step]: true }));
  };

  const selectedMemory = selectedIndex !== null ? MEMORIES[selectedIndex] : null;

  return (
    <section
      aria-label="Urutan foto kenangan dari masa SMP hingga sekarang"
      className="mt-10 bg-[#FDFBF7] border border-[#DDD4C2] rounded-[6px] p-5 sm:p-8 shadow-[0_14px_34px_-16px_rgba(35,31,29,0.1)]"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-5 border-b border-[#EAE2D3]">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-[#786E62]">
            Urutan Kenangan · Dari Masa SMP
          </p>
          <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#231F1D] mt-1.5 [text-wrap:balance]">
            Jejak Langkah Riri & Pupu
          </h2>
        </div>
        <p className="text-xs text-[#6B6259]">
          Klik foto untuk melihat ukuran penuh
        </p>
      </div>

      {/* Chronological 5-Photo Grid */}
      <ol className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
        {MEMORIES.map((item, idx) => (
          <li key={item.step} className="flex flex-col">
            <button
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className="
                group text-left flex flex-col h-full
                bg-[#FAF7F0] border border-[#E5DDD0] rounded-[4px] p-3
                hover:border-[#8E2430]/50 hover:-translate-y-0.5
                transition-all duration-150 cursor-pointer
                focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8E2430]
              "
            >
              {/* Photo Frame */}
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[3px] bg-[#EFE8D9]">
                {!failedImages[item.step] ? (
                  <img
                    src={item.src}
                    alt={item.alt}
                    referrerPolicy="no-referrer"
                    onError={() => handleImageError(item.step)}
                    className={`w-full h-full object-cover ${item.objectPosition ?? 'object-center'} group-hover:scale-[1.03] transition-transform duration-300`}
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center text-[#786E62]">
                    <ImageOff className="w-5 h-5 mb-2" aria-hidden="true" />
                    <span className="text-xs">{item.title}</span>
                  </div>
                )}
              </div>

              {/* Clean Unboxed Metadata & Caption */}
              <div className="pt-3 flex-1 flex flex-col">
                <div className="flex items-center gap-1.5 text-[11px] text-[#786E62]">
                  <span className="font-serif font-semibold text-[#8E2430] tabular-nums">
                    {item.step}.
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="truncate">{item.era}</span>
                </div>

                <h3 className="font-serif text-lg font-semibold text-[#231F1D] mt-1 leading-snug">
                  {item.title}
                </h3>

                <p className="text-xs leading-relaxed text-[#5C534A] mt-1.5">
                  {item.caption}
                </p>
              </div>
            </button>
          </li>
        ))}
      </ol>

      {/* Full-Size Lightbox Modal */}
      <AnimatePresence>
        {selectedMemory && selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#231F1D]/75 backdrop-blur-xs p-4"
            role="dialog"
            aria-modal="true"
            aria-label={selectedMemory.title}
            onClick={() => setSelectedIndex(null)}
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl bg-[#FDFBF7] border border-[#D4C8B0] rounded-[6px] p-4 sm:p-6 shadow-2xl"
            >
              {/* Header */}
              <div className="flex items-center justify-between gap-4 pb-3 border-b border-[#EAE2D3]">
                <div className="flex items-center gap-2 text-xs text-[#6B6259]">
                  <span className="font-serif font-semibold text-[#8E2430] tabular-nums">
                    {selectedMemory.step} / 05
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedMemory.era}</span>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedIndex(null)}
                  aria-label="Tutup pratinjau foto"
                  className="p-2 rounded-md text-[#6B6259] hover:text-[#231F1D] hover:bg-[#EFE8D9] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Uncropped Image Stage */}
              <div className="mt-4 bg-[#EFE8D9] rounded-[4px] overflow-hidden flex items-center justify-center max-h-[62vh]">
                {!failedImages[selectedMemory.step] ? (
                  <img
                    src={selectedMemory.src}
                    alt={selectedMemory.alt}
                    referrerPolicy="no-referrer"
                    className="max-h-[62vh] w-auto max-w-full object-contain"
                  />
                ) : (
                  <div className="py-16 text-center text-sm text-[#6B6259]">
                    Foto tidak dapat dimuat
                  </div>
                )}
              </div>

              {/* Caption & Prev/Next Controls */}
              <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="font-serif text-2xl font-medium text-[#231F1D]">
                    {selectedMemory.title}
                  </h3>
                  <p className="text-sm text-[#5C534A] mt-0.5">
                    {selectedMemory.caption}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIndex(
                        (selectedIndex - 1 + MEMORIES.length) % MEMORIES.length
                      )
                    }
                    aria-label="Foto sebelumnya"
                    className="
                      inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg
                      bg-[#FAF7F0] border border-[#D4C8B0] text-xs font-medium text-[#231F1D]
                      hover:bg-[#EFE8D9] transition-colors cursor-pointer whitespace-nowrap shrink-0
                    "
                  >
                    <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                    <span>Sebelumnya</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIndex((selectedIndex + 1) % MEMORIES.length)
                    }
                    aria-label="Foto berikutnya"
                    className="
                      inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg
                      bg-[#8E2430] text-xs font-medium text-[#FDFBF7]
                      hover:bg-[#771D27] transition-colors cursor-pointer whitespace-nowrap shrink-0
                    "
                  >
                    <span>Berikutnya</span>
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
