/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Volume2, VolumeX, Mail, SlidersHorizontal } from 'lucide-react';
import { EnvelopeStage } from './components/EnvelopeStage';
import { BirthdayLetter } from './components/BirthdayLetter';
import { PetalConfetti } from './components/PetalConfetti';
import { CustomizeModal } from './components/CustomizeModal';
import { musicBox } from './utils/musicBox';

const RECIPIENT_NAME = 'Putri Tri Khotijah';
const RECIPIENT_NICKNAME = 'Riri';

export default function App() {
  const [isLetterOpen, setIsLetterOpen] = useState(false);
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [confettiTrigger, setConfettiTrigger] = useState(0);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [userMuted, setUserMuted] = useState(false);

  const [senderName, setSenderName] = useState('Pupu');
  const [customNote, setCustomNote] = useState('');
  const [isCustomizeOpen, setIsCustomizeOpen] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const dari = params.get('dari');
    const catatan = params.get('catatan');
    if (dari) setSenderName(dari);
    if (catatan) setCustomNote(catatan);

    return () => {
      musicBox.stop();
    };
  }, []);

  const handleStartOpen = () => {
    musicBox.playSealChime();
    if (!userMuted && !musicBox.getPlaying()) {
      window.setTimeout(() => {
        musicBox.start();
        setIsMusicPlaying(true);
      }, 450);
    }
  };

  const handleOpenComplete = () => {
    setIsLetterOpen(true);
    setConfettiTrigger((prev) => prev + 1);
  };

  const handleCloseEnvelope = () => {
    setIsLetterOpen(false);
  };

  const handleToggleMusic = () => {
    if (isMusicPlaying) {
      musicBox.stop();
      setIsMusicPlaying(false);
      setUserMuted(true);
    } else {
      setUserMuted(false);
      musicBox.start();
      setIsMusicPlaying(true);
    }
  };

  const handleCandleCelebrate = () => {
    musicBox.playWishChime();
    setConfettiTrigger((prev) => prev + 1);
  };

  return (
    <div className="min-h-screen flex flex-col paper-grain text-[#231F1D]">
      <PetalConfetti triggerKey={confettiTrigger} />

      {/* Top Navigation Bar */}
      <header className="w-full border-b border-[#E4DCCB] bg-[#F6F2EA]/85 backdrop-blur-sm">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 sm:gap-8">
          <span className="font-serif text-lg sm:text-xl font-semibold tracking-tight text-[#231F1D] whitespace-nowrap shrink-0">
            Putri Tri Khotijah
          </span>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={handleToggleMusic}
              className="
                inline-flex items-center gap-2 px-3.5 py-2 rounded-lg
                text-xs font-medium text-[#5C534A] hover:text-[#231F1D] hover:bg-[#EAE2D3]/70
                transition-colors cursor-pointer whitespace-nowrap shrink-0
                focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#231F1D]
              "
              aria-pressed={isMusicPlaying}
            >
              {isMusicPlaying ? (
                <>
                  <Volume2 className="w-3.5 h-3.5 text-[#8E2430]" aria-hidden="true" />
                  <span>Jeda Melodi</span>
                </>
              ) : (
                <>
                  <VolumeX className="w-3.5 h-3.5 text-[#6B6259]" aria-hidden="true" />
                  <span>Putar Melodi</span>
                </>
              )}
            </button>

            {isLetterOpen ? (
              <button
                type="button"
                onClick={handleCloseEnvelope}
                className="
                  inline-flex items-center gap-2 px-4 py-2 rounded-lg
                  bg-[#FDFBF7] border border-[#D4C8B0] text-xs font-medium text-[#231F1D]
                  hover:bg-[#EAE2D3] transition-colors cursor-pointer whitespace-nowrap shrink-0
                  focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#231F1D]
                "
              >
                <Mail className="w-3.5 h-3.5 text-[#8E2430]" aria-hidden="true" />
                <span>Lipat Kembali</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setIsCustomizeOpen(true)}
                className="
                  inline-flex items-center gap-2 px-4 py-2 rounded-lg
                  bg-[#FDFBF7] border border-[#D4C8B0] text-xs font-medium text-[#231F1D]
                  hover:bg-[#EAE2D3] transition-colors cursor-pointer whitespace-nowrap shrink-0
                  focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#231F1D]
                "
              >
                <SlidersHorizontal className="w-3.5 h-3.5 text-[#6B6259]" aria-hidden="true" />
                <span>Sesuaikan</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Stage */}
      <div className="flex-1 flex flex-col justify-center py-6 sm:py-10">
        {!isLetterOpen ? (
          <EnvelopeStage
            recipientName={RECIPIENT_NAME}
            recipientNickname={RECIPIENT_NICKNAME}
            senderName={senderName}
            isUnlocked={isUnlocked}
            onUnlock={() => setIsUnlocked(true)}
            onStartOpen={handleStartOpen}
            onOpenComplete={handleOpenComplete}
          />
        ) : (
          <BirthdayLetter
            recipientName={RECIPIENT_NAME}
            recipientNickname={RECIPIENT_NICKNAME}
            senderName={senderName}
            customNote={customNote}
            onCelebrate={handleCandleCelebrate}
            onOpenCustomize={() => setIsCustomizeOpen(true)}
          />
        )}
      </div>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-[#E4DCCB] py-5 px-4 text-center text-xs text-[#786E62]">
        <span>Surat Ulang Tahun ke-17 · Untuk {RECIPIENT_NAME} ({RECIPIENT_NICKNAME})</span>
      </footer>

      <CustomizeModal
        isOpen={isCustomizeOpen}
        initialSender={senderName}
        initialNote={customNote}
        onClose={() => setIsCustomizeOpen(false)}
        onSave={(newSender, newNote) => {
          setSenderName(newSender);
          setCustomNote(newNote);
        }}
      />
    </div>
  );
}
