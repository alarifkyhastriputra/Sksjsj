import { useState, useEffect, FormEvent } from 'react';
import { X, Check, Copy } from 'lucide-react';

interface CustomizeModalProps {
  isOpen: boolean;
  initialSender: string;
  initialNote: string;
  onClose: () => void;
  onSave: (sender: string, note: string) => void;
}

export function CustomizeModal({
  isOpen,
  initialSender,
  initialNote,
  onClose,
  onSave,
}: CustomizeModalProps) {
  const [sender, setSender] = useState(initialSender);
  const [note, setNote] = useState(initialNote);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setSender(initialSender);
      setNote(initialNote);
      setCopied(false);
    }
  }, [isOpen, initialSender, initialNote]);

  if (!isOpen) return null;

  const buildShareUrl = (s: string, n: string) => {
    const url = new URL(window.location.href);
    url.searchParams.delete('dari');
    url.searchParams.delete('catatan');
    if (s.trim() && s.trim() !== 'Pupu') {
      url.searchParams.set('dari', s.trim());
    }
    if (n.trim()) {
      url.searchParams.set('catatan', n.trim());
    }
    return url.toString();
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const finalSender = sender.trim() || 'Pupu';
    const finalNote = note.trim();
    const shareUrl = buildShareUrl(finalSender, finalNote);
    window.history.replaceState({}, '', shareUrl);
    onSave(finalSender, finalNote);
    onClose();
  };

  const handleCopyLink = async () => {
    const finalSender = sender.trim() || 'Pupu';
    const shareUrl = buildShareUrl(finalSender, note);
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard API unavailable in restricted context
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#231F1D]/40 backdrop-blur-[2px] p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="customize-modal-title"
    >
      <div className="w-full max-w-md bg-[#FDFBF7] border border-[#D4C8B0] rounded-[6px] p-6 shadow-[0_24px_48px_-12px_rgba(35,31,29,0.28)]">
        <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#EAE2D3]">
          <h2 id="customize-modal-title" className="font-serif text-2xl font-medium text-[#231F1D]">
            Sesuaikan Surat
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup jendela penyesuaian"
            className="p-2 rounded-md text-[#6B6259] hover:text-[#231F1D] hover:bg-[#EFE8D9] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label htmlFor="sender-input" className="block text-xs font-medium text-[#5C534A] mb-1.5">
              Nama Pengirim
            </label>
            <input
              id="sender-input"
              type="text"
              value={sender}
              onChange={(e) => setSender(e.target.value)}
              maxLength={60}
              placeholder="Contoh: Keluarga, Sahabat, atau namamu"
              className="
                w-full px-3.5 py-2.5 rounded-[4px]
                bg-[#FAF7F0] border border-[#D4C8B0] text-sm text-[#231F1D]
                focus:outline-none focus:border-[#8E2430]
              "
            />
          </div>

          <div>
            <label htmlFor="note-input" className="block text-xs font-medium text-[#5C534A] mb-1.5">
              Catatan Pribadi Tambahan (Opsional)
            </label>
            <textarea
              id="note-input"
              rows={3}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              maxLength={240}
              placeholder="Tambahkan pesan khusus untuk Putri Tri Khotijah..."
              className="
                w-full px-3.5 py-2.5 rounded-[4px]
                bg-[#FAF7F0] border border-[#D4C8B0] text-sm text-[#231F1D]
                resize-none focus:outline-none focus:border-[#8E2430]
              "
            />
          </div>

          <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={handleCopyLink}
              className="
                inline-flex items-center gap-2 px-4 py-2.5 rounded-lg
                bg-[#FAF7F0] border border-[#D4C8B0] text-xs font-medium text-[#231F1D]
                hover:bg-[#EFE8D9] transition-colors cursor-pointer whitespace-nowrap shrink-0
              "
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#3F624D]" aria-hidden="true" />
                  <span>Tautan Disalin</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-[#6B6259]" aria-hidden="true" />
                  <span>Salin Tautan</span>
                </>
              )}
            </button>

            <div className="flex items-center gap-2 ml-auto">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-lg text-xs font-medium text-[#6B6259] hover:text-[#231F1D] cursor-pointer whitespace-nowrap shrink-0"
              >
                Batal
              </button>
              <button
                type="submit"
                className="
                  px-5 py-2.5 rounded-lg bg-[#8E2430] text-[#FDFBF7] text-xs font-medium
                  hover:bg-[#771D27] transition-colors cursor-pointer whitespace-nowrap shrink-0
                "
              >
                Simpan
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
