import React, { useState } from 'react';
import { Check, Copy, Link2, Share2, X } from 'lucide-react';
import { WEDDING_CONFIG } from '../data/weddingConfig';
import { buildGuestShareUrl, buildWhatsAppShareUrl } from '../utils/guestParam';
import { GoldDividerSVG } from './OrnamentSVGs';
import { Reveal3D } from './Reveal3D';

export const ClosingFooterSection: React.FC = () => {
  const { brideNick, groomNick, closingPhoto } = WEDDING_CONFIG.couple;
  const { brandCredit, musicCredit } = WEDDING_CONFIG;

  const [shareModalOpen, setShareModalOpen] = useState(false);
  const [targetGuest, setTargetGuest] = useState('Seli Saputri');
  const [copiedLink, setCopiedLink] = useState(false);

  const generatedUrl = buildGuestShareUrl(targetGuest);

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(generatedUrl);
    } catch {
      // ignore
    }
    setCopiedLink(true);
    window.setTimeout(() => setCopiedLink(false), 2000);
  };

  return (
    <>
      {/* Closing Portrait & Gratitude Section */}
      <section
        id="penutup"
        className="relative pt-14 pb-16 px-6 text-center z-10 overflow-hidden"
        style={{
          background: 'linear-gradient(180deg, #B39D7F 0%, #D3C1AB 48%, #E9D9C3 100%)',
        }}
      >
        <Reveal3D variant="zoom-in" className="max-w-[330px] mx-auto">
          <div className="overflow-hidden rounded-t-[240px] rounded-b-[24px] border-2 border-[#D7BB83] shadow-2xl">
            <img
              src={closingPhoto}
              alt={`${brideNick} & ${groomNick}`}
              loading="lazy"
              decoding="async"
              className="w-full aspect-[3/4] object-cover object-center"
            />
          </div>
        </Reveal3D>

        <Reveal3D variant="fade-up" delayMs={120} className="mt-8 max-w-[380px] mx-auto">
          <p className="font-body text-xs sm:text-[13px] leading-relaxed text-[#5A0000]">
            Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i
            berkenan hadir untuk memberikan doa restu kepada kedua mempelai.
          </p>

          <GoldDividerSVG className="w-36 h-5 mx-auto my-4" />

          <p className="font-body text-xs text-[#831919] tracking-wide">Kami Yang Berbahagia,</p>
          <h3 className="mt-2 font-script text-[52px] leading-none text-[#5A0000]">
            {brideNick} &amp; {groomNick}
          </h3>
        </Reveal3D>
      </section>

      {/* Deep Maroon Footer */}
      <footer className="relative bg-[#4C030A] px-6 py-10 text-center text-[#F5E6D3] z-10 border-t border-[#D7BB83]/40">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#D7BB83] bg-[#5A0000] font-script text-2xl text-[#FFE7BA] shadow">
          {brideNick[0]}&amp;{groomNick[0]}
        </div>

        <p className="mt-4 font-ui text-xs text-[#E0C387]">{brandCredit}</p>
        <p className="mt-1 font-ui text-[11px] text-[#F5E6D3]/70">Music: {musicCredit}</p>

        <div className="mt-5 flex justify-center">
          <button
            type="button"
            onClick={() => setShareModalOpen(true)}
            className="inline-flex items-center gap-2 rounded-full border border-[#D7BB83] bg-[#5A0000] px-5 py-2 font-ui text-xs text-[#FFF4DF] hover:bg-[#8A1B26] transition cursor-pointer"
          >
            <Link2 className="w-3.5 h-3.5 text-[#E0C387]" />
            <span>Buat Link Tamu (?to=)</span>
          </button>
        </div>
      </footer>

      {/* Guest Link Generator Modal */}
      {shareModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setShareModalOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl border-2 border-[#D7BB83] bg-[#FFFAF5] p-6 text-left shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h4 className="font-display text-xl font-bold text-[#5A0000]">
                Generator Link Tamu Undangan
              </h4>
              <button
                type="button"
                aria-label="Tutup modal"
                onClick={() => setShareModalOpen(false)}
                className="rounded-full p-1 text-[#5A0000]/70 hover:bg-[#5A0000]/10 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="mt-1.5 font-body text-xs text-[#5A0000]/80">
              Ketik nama tamu untuk membuat tautan undangan personal secara otomatis.
            </p>

            <div className="mt-4">
              <label className="block font-ui text-xs font-medium text-[#5A0000] mb-1">
                Nama Tamu
              </label>
              <input
                type="text"
                value={targetGuest}
                onChange={(e) => setTargetGuest(e.target.value)}
                placeholder="Contoh: Seli Saputri"
                className="w-full rounded-lg border border-[#D7BB83] bg-white px-3.5 py-2 font-body text-sm text-[#5A0000] focus:border-[#5A0000] focus:outline-none"
              />
            </div>

            <div className="mt-3 rounded-lg border border-[#D7BB83]/60 bg-white p-2.5 font-ui text-[11px] text-[#5A0000] break-all">
              {generatedUrl}
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={handleCopyUrl}
                className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#5A0000] bg-white py-2.5 font-ui text-xs font-medium text-[#5A0000] hover:bg-[#5A0000] hover:text-white transition cursor-pointer"
              >
                {copiedLink ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                <span>{copiedLink ? 'Tersalin!' : 'Salin Link'}</span>
              </button>

              <a
                href={buildWhatsAppShareUrl(targetGuest)}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-lg py-2.5 btn-maroon-gold font-ui text-xs font-medium"
              >
                <Share2 className="w-4 h-4" />
                <span>Kirim WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
