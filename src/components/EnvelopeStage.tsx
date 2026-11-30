import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { RotateCw, MailOpen, Lock, Eye, EyeOff, X } from 'lucide-react';

interface EnvelopeStageProps {
  recipientName: string;
  recipientNickname: string;
  senderName: string;
  isUnlocked: boolean;
  onUnlock: () => void;
  onStartOpen: () => void;
  onOpenComplete: () => void;
}

type OpenPhase = 'closed' | 'opening_flap' | 'sliding_letter';

const LINER_IMAGE = '/src/assets/images/envelope_botanical_liner_1796034990018.jpg';
const ENVELOPE_PASSWORD = 'riri cantik';

export function EnvelopeStage({
  recipientName,
  recipientNickname,
  senderName,
  isUnlocked,
  onUnlock,
  onStartOpen,
  onOpenComplete,
}: EnvelopeStageProps) {
  const [side, setSide] = useState<'seal' | 'front'>('seal');
  const [phase, setPhase] = useState<OpenPhase>('closed');
  const [linerError, setLinerError] = useState(false);

  const [showPasswordPrompt, setShowPasswordPrompt] = useState(false);
  const [passwordInput, setPasswordInput] = useState('');
  const [showPasswordText, setShowPasswordText] = useState(false);
  const [passwordError, setPasswordError] = useState('');
  const [showHint, setShowHint] = useState(false);

  const runOpenAnimation = () => {
    onStartOpen();

    const beginSequence = () => {
      setPhase('opening_flap');
      window.setTimeout(() => {
        setPhase('sliding_letter');
      }, 520);
      window.setTimeout(() => {
        onOpenComplete();
      }, 1350);
    };

    if (side === 'front') {
      setSide('seal');
      window.setTimeout(beginSequence, 420);
    } else {
      beginSequence();
    }
  };

  const handleOpenEnvelope = () => {
    if (phase !== 'closed') return;

    if (!isUnlocked) {
      setPasswordError('');
      setShowPasswordPrompt(true);
      return;
    }

    runOpenAnimation();
  };

  const handlePasswordSubmit = (e: FormEvent) => {
    e.preventDefault();
    const normalized = passwordInput.trim().replace(/\s+/g, ' ').toLowerCase();
    if (normalized === ENVELOPE_PASSWORD) {
      setPasswordError('');
      setShowPasswordPrompt(false);
      onUnlock();
      runOpenAnimation();
    } else {
      setPasswordError('Kata sandinya belum tepat nih, coba cek lagi ya sayang.');
    }
  };

  const isFlapOpen = phase === 'opening_flap' || phase === 'sliding_letter';
  const isLetterSliding = phase === 'sliding_letter';

  return (
    <section
      aria-label="Amplop surat ulang tahun"
      className="flex flex-col items-center justify-center w-full py-6 sm:py-10 px-4"
    >
      {/* Editorial Intro Header */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="text-center max-w-xl mb-8 sm:mb-10"
      >
        <p className="text-xs uppercase tracking-[0.2em] text-[#6B6259] mb-3">
          Edisi Ulang Tahun ke-17 · Untuk {recipientNickname}
        </p>
        <h1 className="font-serif text-3xl sm:text-5xl font-medium tracking-tight text-[#231F1D] [text-wrap:balance]">
          {recipientName}
        </h1>
        <p className="text-sm sm:text-base text-[#5C534A] mt-3 leading-relaxed">
          Sebuah surat spesial dari {senderName} buat {recipientNickname}. Ketuk segel lilin untuk membuka.
        </p>
      </motion.div>

      {/* 3D Interactive Envelope */}
      <div className="w-full max-w-[540px] perspective-1200">
        <motion.div
          animate={{ rotateY: side === 'front' ? 180 : 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full aspect-[1.46/1] preserve-3d"
        >
          {/* ================= BACK SIDE (WAX SEAL & OPENING MECHANISM) ================= */}
          <div
            className="absolute inset-0 backface-hidden rounded-[6px] select-none"
            style={{
              boxShadow:
                '0 22px 48px -14px rgba(35, 31, 29, 0.18), 0 4px 14px -2px rgba(35, 31, 29, 0.08)',
            }}
          >
            {/* Outer Envelope Body & Inner Botanical Liner */}
            <div className="relative w-full h-full rounded-[6px] overflow-visible bg-[#E7DEC9] border border-[#D4C8B0]">
              {/* Inner Pocket Backdrop (Botanical Liner) */}
              <div className="absolute inset-[1px] rounded-[5px] overflow-hidden bg-[#F3EDE0]">
                {!linerError ? (
                  <img
                    src={LINER_IMAGE}
                    alt="Pelapis amplop ilustrasi botani bunga putih dan chamomile"
                    referrerPolicy="no-referrer"
                    onError={() => setLinerError(true)}
                    className="w-full h-full object-cover opacity-90"
                  />
                ) : (
                  <div
                    className="w-full h-full"
                    style={{
                      background:
                        'radial-gradient(circle at 30% 30%, #EFE8D8 0%, #DFD4BE 100%)',
                    }}
                  />
                )}
                <div className="absolute inset-0 bg-[#231F1D]/10" />
              </div>

              {/* Sliding Ivory Letter Card emerging from pocket */}
              <motion.div
                initial={false}
                animate={
                  isLetterSliding
                    ? { y: '-54%', opacity: 1, scale: 1 }
                    : { y: '6%', opacity: isFlapOpen ? 1 : 0, scale: 0.97 }
                }
                transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                className="
                  absolute left-[6%] right-[6%] top-[10%] bottom-[10%] z-10
                  rounded-[4px] bg-[#FDFBF7] border border-[#DDD4C2]
                  px-6 py-6 flex flex-col items-center justify-start text-center
                  shadow-[0_10px_28px_rgba(35,31,29,0.12)]
                "
              >
                <div className="w-full h-full border border-[#E7DFCF] rounded-[2px] px-4 py-5 flex flex-col items-center justify-center">
                  <span className="text-[11px] uppercase tracking-[0.22em] text-[#8A7D6D]">
                    Ulang Tahun ke-17
                  </span>
                  <p className="font-serif text-2xl sm:text-3xl italic text-[#231F1D] mt-2">
                    Selamat Ulang Tahun, {recipientNickname}
                  </p>
                  <p className="font-serif text-lg sm:text-xl font-semibold tracking-wide text-[#8E2430] mt-1">
                    {recipientName}
                  </p>
                  <div className="w-16 h-px bg-[#D6CEBE] my-3" />
                  <p className="text-xs text-[#6B6259] max-w-[26ch] leading-relaxed">
                    Membuka surat cinta, permintaan maaf, dan doa terbaik dari {senderName}...
                  </p>
                </div>
              </motion.div>

              {/* Envelope Side & Bottom Pocket Flaps (Foreground SVG Layer) */}
              <div className="absolute inset-0 z-20 pointer-events-none rounded-[6px] overflow-hidden">
                <svg
                  viewBox="0 0 540 370"
                  preserveAspectRatio="none"
                  className="w-full h-full block"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="leftFlapGrad" x1="0" y1="0" x2="1" y2="0.5">
                      <stop offset="0%" stopColor="#EBE3D2" />
                      <stop offset="100%" stopColor="#E1D7C2" />
                    </linearGradient>
                    <linearGradient id="rightFlapGrad" x1="1" y1="0" x2="0" y2="0.5">
                      <stop offset="0%" stopColor="#E8DFCD" />
                      <stop offset="100%" stopColor="#DDD2BC" />
                    </linearGradient>
                    <linearGradient id="bottomFlapGrad" x1="0.5" y1="1" x2="0.5" y2="0">
                      <stop offset="0%" stopColor="#EFE8D9" />
                      <stop offset="100%" stopColor="#E4DAC5" />
                    </linearGradient>
                  </defs>

                  {/* Left Fold */}
                  <polygon
                    points="0,0 278,195 0,370"
                    fill="url(#leftFlapGrad)"
                    stroke="#D2C5AC"
                    strokeWidth="1"
                  />
                  {/* Right Fold */}
                  <polygon
                    points="540,0 262,195 540,370"
                    fill="url(#rightFlapGrad)"
                    stroke="#D2C5AC"
                    strokeWidth="1"
                  />
                  {/* Bottom Fold */}
                  <polygon
                    points="0,370 236,168 304,168 540,370"
                    fill="url(#bottomFlapGrad)"
                    stroke="#CFC2A8"
                    strokeWidth="1"
                  />
                </svg>

                {/* Subtle Calligraphic Recipient Slip on Lower Pocket */}
                <div className="absolute bottom-5 sm:bottom-6 left-1/2 -translate-x-1/2 text-center w-[76%]">
                  <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[#786E62]">
                    Untuk Sayangku · {recipientNickname}
                  </p>
                  <p className="font-serif text-xl sm:text-2xl font-semibold text-[#231F1D] tracking-wide mt-0.5 truncate">
                    {recipientName}
                  </p>
                </div>
              </div>

              {/* Top Triangular Hinged Flap (Rotates in 3D) */}
              <motion.div
                initial={false}
                animate={{
                  rotateX: isFlapOpen ? 176 : 0,
                }}
                transition={{
                  duration: 0.62,
                  ease: [0.16, 1, 0.3, 1],
                }}
                style={{
                  transformOrigin: 'top center',
                  zIndex: isFlapOpen ? 5 : 30,
                }}
                className="absolute top-0 left-0 right-0 h-[57%] preserve-3d pointer-events-none"
              >
                {/* Outside of Top Flap (visible when closed) */}
                <div
                  className="absolute inset-0 backface-hidden"
                  style={{
                    clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                    background: 'linear-gradient(180deg, #F1EBDD 0%, #E4DAC4 100%)',
                    filter: 'drop-shadow(0 4px 6px rgba(35,31,29,0.12))',
                  }}
                >
                  <div
                    className="w-full h-full border-t border-[#D3C7AF]"
                    style={{
                      backgroundImage:
                        'linear-gradient(to bottom right, rgba(255,255,255,0.28), transparent 60%)',
                    }}
                  />
                </div>

                {/* Inside of Top Flap (Botanical Liner revealed when opened) */}
                <div
                  className="absolute inset-0 backface-hidden overflow-hidden bg-[#F3EDE0]"
                  style={{
                    transform: 'rotateX(180deg)',
                    clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                  }}
                >
                  {!linerError && (
                    <img
                      src={LINER_IMAGE}
                      alt=""
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>
              </motion.div>

              {/* Clickable Ruby Wax Seal ("P" Monogram) */}
              <AnimatePresence>
                {phase === 'closed' && (
                  <motion.button
                    type="button"
                    onClick={handleOpenEnvelope}
                    aria-label={`Buka surat ulang tahun untuk ${recipientName}`}
                    initial={{ scale: 0.92, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 1.18, opacity: 0, y: -12 }}
                    whileHover={{ scale: 1.06 }}
                    whileTap={{ scale: 0.96 }}
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    className="
                      absolute left-1/2 top-[53%] -translate-x-1/2 -translate-y-1/2 z-40
                      w-20 h-20 sm:w-[88px] sm:h-[88px] rounded-full
                      flex items-center justify-center cursor-pointer
                      focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8E2430]
                    "
                  >
                    <svg
                      viewBox="0 0 100 100"
                      className="w-full h-full drop-shadow-[0_6px_12px_rgba(70,15,22,0.34)]"
                      aria-hidden="true"
                    >
                      <defs>
                        <radialGradient id="waxGrad" cx="38%" cy="32%" r="68%">
                          <stop offset="0%" stopColor="#B43846" />
                          <stop offset="55%" stopColor="#8E2430" />
                          <stop offset="100%" stopColor="#5D131C" />
                        </radialGradient>
                        <radialGradient id="waxInner" cx="50%" cy="50%" r="50%">
                          <stop offset="0%" stopColor="#7C1D28" />
                          <stop offset="100%" stopColor="#992936" />
                        </radialGradient>
                      </defs>
                      {/* Organic Hand-Pressed Wax Perimeter */}
                      <path
                        d="M50 4 C61 3, 73 7, 81 14 C89 21, 95 33, 95 45 C96 58, 91 71, 83 80 C75 89, 63 95, 51 95 C38 96, 25 91, 17 82 C8 73, 4 60, 5 47 C5 34, 11 21, 20 13 C28 6, 39 5, 50 4 Z"
                        fill="url(#waxGrad)"
                      />
                      {/* Embossed Inner Rim */}
                      <circle
                        cx="50"
                        cy="50"
                        r="33"
                        fill="url(#waxInner)"
                        stroke="#B84B57"
                        strokeWidth="1.5"
                        strokeOpacity="0.65"
                      />
                      <circle
                        cx="50"
                        cy="50"
                        r="29"
                        fill="none"
                        stroke="#4C0D14"
                        strokeWidth="0.9"
                        strokeOpacity="0.55"
                      />
                      {/* Monogram Letter P */}
                      <text
                        x="50"
                        y="61"
                        textAnchor="middle"
                        fill="#F4E6D2"
                        style={{
                          fontFamily: '"Cormorant Garamond", Georgia, serif',
                          fontSize: '38px',
                          fontWeight: 600,
                          fontStyle: 'italic',
                        }}
                      >
                        P
                      </text>
                    </svg>
                  </motion.button>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* ================= FRONT SIDE (POSTAGE STAMP & ADDRESSING) ================= */}
          <div
            className="absolute inset-0 backface-hidden rounded-[6px] bg-[#EFE8D9] border border-[#D4C8B0] p-6 sm:p-8 flex flex-col justify-between select-none"
            style={{
              transform: 'rotateY(180deg)',
              boxShadow:
                '0 22px 48px -14px rgba(35, 31, 29, 0.18), 0 4px 14px -2px rgba(35, 31, 29, 0.08)',
            }}
          >
            {/* Top Row: Sender & Postage Stamp */}
            <div className="flex items-start justify-between gap-4">
              <div className="text-left">
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#7B7165]">
                  Pengirim
                </p>
                <p className="font-serif text-base sm:text-lg text-[#231F1D] mt-0.5">
                  {senderName}
                </p>
              </div>

              {/* Vintage Postage Stamp + Circular Cancellation Postmark */}
              <div className="relative flex items-center">
                {/* Circular Ink Postmark */}
                <svg
                  viewBox="0 0 90 90"
                  className="w-16 h-16 sm:w-20 sm:h-20 -mr-5 text-[#6B6259]/55 pointer-events-none"
                  aria-hidden="true"
                >
                  <circle
                    cx="45"
                    cy="45"
                    r="34"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeDasharray="3 2"
                  />
                  <circle
                    cx="45"
                    cy="45"
                    r="24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="0.9"
                  />
                  <text
                    x="45"
                    y="42"
                    textAnchor="middle"
                    fill="currentColor"
                    fontSize="7"
                    letterSpacing="1.6"
                    fontFamily="sans-serif"
                  >
                    ISTIMEWA
                  </text>
                  <text
                    x="45"
                    y="53"
                    textAnchor="middle"
                    fill="currentColor"
                    fontSize="7"
                    letterSpacing="1.2"
                    fontFamily="sans-serif"
                  >
                    30 · 11 · 26
                  </text>
                </svg>

                {/* Perforated Postage Stamp */}
                <div className="w-16 h-20 sm:w-[74px] sm:h-[88px] bg-[#FAF6EE] border border-[#C7BA9E] p-1.5 shadow-sm flex flex-col items-center justify-between">
                  <div className="w-full h-full border border-[#D8CCB6] flex flex-col items-center justify-between py-1.5 px-1 bg-[#F5EFE3]">
                    <span className="text-[8px] uppercase tracking-[0.16em] text-[#6B6259]">
                      Pos Surat
                    </span>
                    <svg
                      viewBox="0 0 36 36"
                      className="w-6 h-6 text-[#8E2430]"
                      aria-hidden="true"
                    >
                      <circle cx="18" cy="18" r="3" fill="#C7A35D" />
                      <ellipse cx="18" cy="10" rx="3.2" ry="5.2" fill="currentColor" opacity="0.85" />
                      <ellipse cx="18" cy="26" rx="3.2" ry="5.2" fill="currentColor" opacity="0.85" />
                      <ellipse cx="10" cy="18" rx="5.2" ry="3.2" fill="currentColor" opacity="0.85" />
                      <ellipse cx="26" cy="18" rx="5.2" ry="3.2" fill="currentColor" opacity="0.85" />
                    </svg>
                    <span className="text-[8px] font-medium tabular-nums tracking-wider text-[#231F1D]">
                      2026
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Center Address Block */}
            <div className="my-auto text-center py-4">
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#7B7165] mb-2">
                Untuk Cintaku · {recipientNickname}
              </p>
              <p className="font-serif text-3xl sm:text-4xl font-semibold text-[#231F1D] tracking-tight">
                {recipientName}
              </p>
              <div className="w-48 h-px bg-[#C9BCA3] mx-auto my-3" />
              <p className="font-serif italic text-base sm:text-lg text-[#5C534A]">
                Happy 17th Birthday, Riri sayang
              </p>
            </div>

            {/* Bottom Corner Note */}
            <div className="flex items-center justify-between text-[11px] text-[#7B7165]">
              <span>Edisi Sweet Seventeen</span>
              <span className="tabular-nums">Usia 17 · Khusus Riri</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Action Controls Below Envelope */}
      <div className="mt-8 sm:mt-10 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={handleOpenEnvelope}
          disabled={phase !== 'closed'}
          className="
            inline-flex items-center gap-2.5 px-6 py-3 rounded-lg
            bg-[#8E2430] text-[#FDFBF7] text-sm font-medium
            hover:bg-[#771D27] active:scale-[0.98] disabled:opacity-60
            transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0
            shadow-[0_8px_20px_-6px_rgba(142,36,48,0.45)]
            focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8E2430]
          "
        >
          <MailOpen className="w-4 h-4" aria-hidden="true" />
          <span>{phase === 'closed' ? 'Buka Surat' : 'Membuka Amplop...'}</span>
        </button>

        <button
          type="button"
          onClick={() => setSide((prev) => (prev === 'seal' ? 'front' : 'seal'))}
          disabled={phase !== 'closed'}
          className="
            inline-flex items-center gap-2 px-5 py-3 rounded-lg
            bg-[#FDFBF7] border border-[#D4C8B0] text-[#231F1D] text-sm font-medium
            hover:bg-[#EFE8D9] active:scale-[0.98] disabled:opacity-50
            transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0
            focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#231F1D]
          "
        >
          <RotateCw className="w-4 h-4 text-[#6B6259]" aria-hidden="true" />
          <span>{side === 'seal' ? 'Lihat Sisi Depan' : 'Lihat Segel Lilin'}</span>
        </button>
      </div>

      {/* Password Gate Dialog */}
      <AnimatePresence>
        {showPasswordPrompt && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#231F1D]/45 backdrop-blur-[2px] p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="password-dialog-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-sm bg-[#FDFBF7] border border-[#D4C8B0] rounded-[6px] p-6 shadow-[0_24px_48px_-12px_rgba(35,31,29,0.28)]"
            >
              <div className="flex items-start justify-between gap-3 pb-4 border-b border-[#EAE2D3]">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#786E62]">
                    Segel Terkunci
                  </p>
                  <h2
                    id="password-dialog-title"
                    className="font-serif text-2xl font-medium text-[#231F1D] mt-1"
                  >
                    Masukkan Kata Sandi
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setShowPasswordPrompt(false)}
                  aria-label="Tutup jendela kata sandi"
                  className="p-2 rounded-md text-[#6B6259] hover:text-[#231F1D] hover:bg-[#EFE8D9] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handlePasswordSubmit} className="mt-5 space-y-4">
                <p className="text-xs leading-relaxed text-[#5C534A]">
                  Amplop ini khusus untuk {recipientNickname}. Masukkan kata sandi rahasia untuk membuka segel lilinnya.
                </p>

                <div>
                  <label htmlFor="envelope-password" className="sr-only">
                    Kata sandi amplop
                  </label>
                  <div className="relative">
                    <input
                      id="envelope-password"
                      type={showPasswordText ? 'text' : 'password'}
                      autoFocus
                      value={passwordInput}
                      onChange={(e) => {
                        setPasswordInput(e.target.value);
                        if (passwordError) setPasswordError('');
                      }}
                      placeholder="Ketik kata sandi..."
                      className="
                        w-full pl-3.5 pr-10 py-2.5 rounded-[4px]
                        bg-[#FAF7F0] border border-[#D4C8B0] text-sm text-[#231F1D]
                        placeholder:text-[#998E80]
                        focus:outline-none focus:border-[#8E2430]
                      "
                    />
                    <button
                      type="button"
                      onClick={() => setShowPasswordText((prev) => !prev)}
                      aria-label={showPasswordText ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#6B6259] hover:text-[#231F1D] cursor-pointer"
                    >
                      {showPasswordText ? (
                        <EyeOff className="w-4 h-4" aria-hidden="true" />
                      ) : (
                        <Eye className="w-4 h-4" aria-hidden="true" />
                      )}
                    </button>
                  </div>

                  {passwordError && (
                    <p role="alert" className="text-xs text-[#8E2430] mt-2">
                      {passwordError}
                    </p>
                  )}
                </div>

                {showHint && (
                  <p className="text-xs italic text-[#6B6259] bg-[#F7F3EA] border border-[#EAE2D3] rounded-[4px] px-3 py-2">
                    Petunjuk: Dua kata pujian buat Riri.
                  </p>
                )}

                <div className="flex items-center justify-between gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => setShowHint((prev) => !prev)}
                    className="text-xs text-[#6B6259] hover:text-[#231F1D] underline underline-offset-4 cursor-pointer whitespace-nowrap shrink-0"
                  >
                    {showHint ? 'Tutup petunjuk' : 'Lihat petunjuk'}
                  </button>

                  <button
                    type="submit"
                    className="
                      inline-flex items-center gap-2 px-5 py-2.5 rounded-lg
                      bg-[#8E2430] text-[#FDFBF7] text-xs font-medium
                      hover:bg-[#771D27] transition-colors cursor-pointer whitespace-nowrap shrink-0
                    "
                  >
                    <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Buka Segel</span>
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
