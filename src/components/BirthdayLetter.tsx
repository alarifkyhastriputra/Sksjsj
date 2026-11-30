import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Flame, RotateCcw, Sparkles } from 'lucide-react';
import { MemoryTimeline } from './MemoryTimeline';

interface BirthdayLetterProps {
  recipientName: string;
  recipientNickname: string;
  senderName: string;
  customNote: string;
  onCelebrate: () => void;
  onOpenCustomize: () => void;
}

const KEEPSAKE_IMAGE = '/assets/aistudio/Image_November_30__2026_-_6_04PM_e0b3950f';

const WISH_ITEMS = [
  {
    num: '01.',
    title: 'Cita-Cita & Keinginan di Usia 17',
    body: 'Semoga semua cita-cita sama keinginan Riri di usia 17 tahun ini bisa tercapai satu per satu dengan lancar dan selalu pantang menyerah.',
  },
  {
    num: '02.',
    title: 'Sehat, Panjang Umur & Berbakti',
    body: 'Semoga Riri selalu diberikan kesehatan, umur panjang, bisa menjadi pribadi yang lebih baik lagi, dan menjadi anak yang selalu nurut sama orang tua.',
  },
  {
    num: '03.',
    title: 'Bahagia Selalu Sama Pupu',
    body: 'Semoga Riri bahagia terus bareng Pupu—makin saling ngerti, makin kuat melewati apa pun, dan nggak kehabisan tawa setiap hari.',
  },
];

export function BirthdayLetter({
  recipientName,
  recipientNickname,
  senderName,
  customNote,
  onCelebrate,
  onOpenCustomize,
}: BirthdayLetterProps) {
  const [imageError, setImageError] = useState(false);
  const [wishInput, setWishInput] = useState('');
  const [savedWish, setSavedWish] = useState('');
  const [candleLit, setCandleLit] = useState(true);

  const handleBlowCandle = (e: FormEvent) => {
    e.preventDefault();
    if (!candleLit) return;
    const trimmed = wishInput.trim();
    setSavedWish(
      trimmed ||
        'Semoga di umur 17 tahun ini semua cita-cita Riri tercapai satu per satu dan bahagia selalu sama Pupu.'
    );
    setCandleLit(false);
    onCelebrate();
  };

  const handleRelight = () => {
    setCandleLit(true);
    setWishInput('');
  };

  return (
    <motion.main
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="w-full max-w-5xl mx-auto px-4 sm:px-6 pb-16 pt-2"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* ================= LEFT COLUMN: STATIONERY LETTER ================= */}
        <article
          aria-label={`Surat Ulang Tahun untuk ${recipientName}`}
          className="
            lg:col-span-7 bg-[#FDFBF7] border border-[#DDD4C2] rounded-[6px]
            p-5 sm:p-8 shadow-[0_18px_42px_-16px_rgba(35,31,29,0.12)]
          "
        >
          {/* Inner Hairline Stationery Frame */}
          <div className="border border-[#EAE2D3] rounded-[3px] px-5 py-7 sm:px-9 sm:py-10">
            {/* Unboxed Metadata Line */}
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#786E62]">
              <span>Surat Ulang Tahun</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">Usia 17 Tahun</span>
              <span aria-hidden="true">·</span>
              <span>
                {recipientName} ({recipientNickname})
              </span>
            </div>

            {/* Display Headline */}
            <h1 className="font-serif text-3xl sm:text-[42px] leading-[1.15] font-medium text-[#231F1D] mt-4 [text-wrap:balance]">
              Selamat Ulang Tahun,{' '}
              <span className="italic text-[#8E2430]">
                {recipientName} ({recipientNickname})
              </span>
            </h1>

            <div className="w-full h-px bg-[#E5DDD0] my-6" />

            {/* Salutation */}
            <p className="font-serif italic text-xl text-[#47403A] mb-5">
              Selamat ulang tahun, sayangku!
            </p>

            {/* Letter Body with Drop Cap */}
            <div className="space-y-5 font-serif text-[19px] sm:text-[20px] leading-[1.72] text-[#2A2522]">
              <p className="first-letter:text-[54px] first-letter:font-serif first-letter:font-semibold first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-[0.82] first-letter:text-[#8E2430]">
                Huhuhu, maaf ya kalau selama ini aku banyak salah sama Riri. Maaf juga kalau aku sering nggak ngerti Riri, sering bikin Riri marah. Aku minta maaf yaaa, sayang.
              </p>

              <p>
                Tapi, etssss... Selamat ulang tahun ya, cintaku! Semoga semua cita-cita sama keinginan Riri di usia 17 tahun ini bisa tercapai satu per satu. Semoga Riri selalu diberikan kesehatan, bahagia sama Pupu, umur panjang, semoga Riri bisa menjadi pribadi yang lebih baik lagi, dan menjadi anak yang selalu nurut sama orang tua.
              </p>

              {customNote.trim() && (
                <p className="italic text-[#4D3B32] bg-[#F7F3EA] px-5 py-4 rounded-[4px] border border-[#E6DEC9]">
                  “{customNote.trim()}”
                </p>
              )}
            </div>

            {/* Editorial Pull Quote (Hairline top/bottom, no thick left bar) */}
            <blockquote className="my-8 py-6 border-y border-[#E5DDD0] text-center">
              <p className="font-serif italic text-xl sm:text-2xl leading-[1.5] text-[#231F1D] [text-wrap:balance]">
                “Pokoknya, semoga di umur yang 17, Riri bahagia selalu, pantang menyerah—anjayyy! Sekali lagi, happy birthday, Riri sayanggg!”
              </p>
            </blockquote>

            {/* Curated Numbered Wishes */}
            <section aria-label="Tiga Harapan di Usia 17" className="mt-8">
              <h2 className="text-xs uppercase tracking-[0.18em] text-[#786E62] mb-5">
                Doa & Harapan di Usia 17
              </h2>

              <div className="divide-y divide-[#EAE2D3]">
                {WISH_ITEMS.map((item) => (
                  <div key={item.num} className="py-4 first:pt-0 last:pb-0 flex gap-4 items-baseline">
                    <span className="font-serif text-lg font-semibold text-[#8E2430] tabular-nums shrink-0">
                      {item.num}
                    </span>
                    <div>
                      <h3 className="font-serif text-xl font-semibold text-[#231F1D]">
                        {item.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#5C534A] mt-1">
                        {item.body}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <div className="w-full h-px bg-[#E5DDD0] my-7" />

            {/* Closing & Signature */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="font-serif italic text-lg text-[#5C534A]">
                  Dengan penuh sayang dan doa terbaik,
                </p>
                <p className="font-serif text-2xl font-semibold text-[#231F1D] mt-1.5">
                  {senderName}
                </p>
              </div>

              <button
                type="button"
                onClick={onOpenCustomize}
                className="
                  self-start sm:self-end text-xs font-medium text-[#6B6259]
                  hover:text-[#8E2430] underline underline-offset-4
                  transition-colors cursor-pointer whitespace-nowrap shrink-0
                  py-1
                "
              >
                Sesuaikan nama pengirim & catatan
              </button>
            </div>
          </div>
        </article>

        {/* ================= RIGHT COLUMN: BOUQUET & CANDLE WISH RITUAL ================= */}
        <aside className="lg:col-span-5 flex flex-col gap-7">
          {/* Keepsake Teddy Bear Photograph */}
          <figure className="bg-[#FDFBF7] border border-[#DDD4C2] rounded-[6px] p-4 shadow-[0_14px_34px_-16px_rgba(35,31,29,0.1)]">
            <div className="aspect-[4/3] sm:aspect-[3/4] max-h-[340px] w-full overflow-hidden rounded-[3px] bg-[#EFE8D9]">
              {!imageError ? (
                <img
                  src={KEEPSAKE_IMAGE}
                  alt="Boneka beruang cokelat berpita untuk ulang tahun ke-17 Putri Tri Khotijah (Riri)"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="w-full h-full object-cover object-center"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#EFE8D9]">
                  <Sparkles className="w-6 h-6 text-[#8E2430] mb-2" aria-hidden="true" />
                  <p className="font-serif italic text-lg text-[#47403A]">
                    Boneka Beruang untuk Riri
                  </p>
                </div>
              )}
            </div>
            <figcaption className="mt-3 text-xs font-serif italic text-[#6B6259] text-center">
              Gbr. 1 — Boneka beruang hangat untuk menemani ulang tahun ke-17 Riri sayang.
            </figcaption>
          </figure>

          {/* Interactive Candle Wish Card */}
          <section
            aria-label="Ritual tiup lilin ulang tahun ke-17"
            className="bg-[#FDFBF7] border border-[#DDD4C2] rounded-[6px] p-6 shadow-[0_14px_34px_-16px_rgba(35,31,29,0.1)]"
          >
            <div className="flex items-center justify-between gap-2 mb-4">
              <h2 className="font-serif text-2xl font-medium text-[#231F1D]">
                Tiup Lilin ke-17
              </h2>
              <span className="text-xs text-[#786E62] whitespace-nowrap">
                {candleLit ? 'Lilin menyala' : 'Harapan terkirim'}
              </span>
            </div>

            {/* Interactive SVG Brass Candlestick */}
            <div className="flex justify-center py-4 bg-[#F7F3EA] border border-[#EAE2D3] rounded-[4px] mb-5">
              <svg
                viewBox="0 0 120 140"
                className="w-28 h-32"
                aria-label={candleLit ? 'Lilin ulang tahun ke-17 menyala' : 'Lilin ulang tahun telah ditiup'}
              >
                {/* Warm Ambient Glow when lit */}
                {candleLit && (
                  <circle
                    cx="60"
                    cy="34"
                    r="26"
                    fill="#F5C469"
                    opacity="0.22"
                  />
                )}

                {/* Flame */}
                <AnimatePresence>
                  {candleLit ? (
                    <motion.g
                      key="flame"
                      initial={{ opacity: 0, scale: 0.7 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.4, y: -8 }}
                      transition={{ duration: 0.25 }}
                      className="candle-flame"
                    >
                      <path
                        d="M60 12 C67 24, 69 34, 60 42 C51 34, 53 24, 60 12 Z"
                        fill="#E88B28"
                      />
                      <path
                        d="M60 20 C64 27, 65 34, 60 39 C55 34, 56 27, 60 20 Z"
                        fill="#FFE38E"
                      />
                    </motion.g>
                  ) : (
                    <motion.path
                      key="smoke"
                      d="M60 42 Q55 32 62 24 T58 10"
                      fill="none"
                      stroke="#9B9084"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      initial={{ opacity: 0, pathLength: 0 }}
                      animate={{ opacity: [0, 0.7, 0], pathLength: 1, y: -6 }}
                      transition={{ duration: 1.6, ease: 'easeOut' }}
                    />
                  )}
                </AnimatePresence>

                {/* Wick */}
                <line
                  x1="60"
                  y1="42"
                  x2="60"
                  y2="49"
                  stroke="#2D2622"
                  strokeWidth="2"
                  strokeLinecap="round"
                />

                {/* Beeswax Candle Body */}
                <rect
                  x="50"
                  y="49"
                  width="20"
                  height="56"
                  rx="3"
                  fill="#FBF6EA"
                  stroke="#D9CEBA"
                  strokeWidth="1"
                />
                {/* Subtle Wax Drip */}
                <path
                  d="M52 49 C52 58, 55 60, 55 52 C55 56, 58 63, 59 50"
                  fill="#EFE6D4"
                />
                {/* Engraved 17 on Candle */}
                <text
                  x="60"
                  y="83"
                  textAnchor="middle"
                  fill="#9E7B43"
                  style={{
                    fontFamily: '"Cormorant Garamond", Georgia, serif',
                    fontSize: '13px',
                    fontWeight: 600,
                  }}
                >
                  17
                </text>

                {/* Vintage Brass Saucer Holder */}
                <rect x="44" y="105" width="32" height="5" rx="2" fill="#B69352" />
                <path
                  d="M32 114 C32 110, 88 110, 88 114 L82 120 L38 120 Z"
                  fill="#9E7B43"
                />
                <ellipse cx="60" cy="121" rx="24" ry="3" fill="#7D5F30" />
              </svg>
            </div>

            {candleLit ? (
              <form onSubmit={handleBlowCandle} className="space-y-3">
                <label htmlFor="wish-input" className="block text-xs text-[#6B6259]">
                  Tulis keinginan Riri di usia 17 tahun, lalu tiup lilinnya:
                </label>
                <input
                  id="wish-input"
                  type="text"
                  value={wishInput}
                  onChange={(e) => setWishInput(e.target.value)}
                  maxLength={140}
                  placeholder="Contoh: Semoga semua cita-cita tercapai & bahagia sama Pupu..."
                  className="
                    w-full px-3.5 py-2.5 rounded-[4px]
                    bg-[#FAF7F0] border border-[#D4C8B0] text-sm text-[#231F1D]
                    placeholder:text-[#998E80]
                    focus:outline-none focus:border-[#8E2430]
                  "
                />
                <button
                  type="submit"
                  className="
                    w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg
                    bg-[#8E2430] text-[#FDFBF7] text-sm font-medium
                    hover:bg-[#771D27] active:scale-[0.99] transition-all duration-150
                    cursor-pointer whitespace-nowrap shrink-0
                    focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8E2430]
                  "
                >
                  <Flame className="w-4 h-4" aria-hidden="true" />
                  <span>Tiup Lilin</span>
                </button>
              </form>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-4"
              >
                <div className="bg-[#F7F3EA] border border-[#E5DDD0] rounded-[4px] p-4">
                  <p className="text-[11px] uppercase tracking-[0.16em] text-[#786E62]">
                    Harapan Usia 17 Tahun
                  </p>
                  <p className="font-serif italic text-lg text-[#231F1D] mt-1.5 leading-relaxed">
                    “{savedWish}”
                  </p>
                  <p className="text-xs text-[#6B6259] mt-2">
                    Aamiin! Semangat terus dan bahagia selalu ya, Riri sayang.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleRelight}
                  className="
                    w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg
                    bg-[#FDFBF7] border border-[#D4C8B0] text-[#231F1D] text-sm font-medium
                    hover:bg-[#EFE8D9] transition-colors cursor-pointer whitespace-nowrap shrink-0
                  "
                >
                  <RotateCcw className="w-4 h-4 text-[#6B6259]" aria-hidden="true" />
                  <span>Nyalakan Lilin Lagi</span>
                </button>
              </motion.div>
            )}
          </section>
        </aside>
      </div>

      {/* Chronological Photo Timeline (SMP -> SMA) */}
      <MemoryTimeline />
    </motion.main>
  );
}
