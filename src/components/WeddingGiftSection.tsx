import React, { useState } from 'react';
import { Check, ChevronDown, ChevronUp, Copy, Gift, MapPin } from 'lucide-react';
import { WEDDING_CONFIG } from '../data/weddingConfig';
import { GoldDividerSVG } from './OrnamentSVGs';
import { Reveal3D } from './Reveal3D';

export const WeddingGiftSection: React.FC = () => {
  const [expanded, setExpanded] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const { accounts, physicalAddress } = WEDDING_CONFIG.gift;

  const handleCopy = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedKey(key);
    window.setTimeout(() => {
      setCopiedKey((prev) => (prev === key ? null : prev));
    }, 2000);
  };

  return (
    <section id="amplop-digital" className="relative py-14 px-5 z-10">
      <Reveal3D variant="zoom-in">
        <div className="mx-auto max-w-[410px] rounded-[28px] border-2 border-[#D7BB83] bg-[#FFFAF5]/93 px-6 py-10 text-center shadow-[0_18px_40px_rgba(38,2,7,0.38)] backdrop-blur-sm">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#5A0000] text-[#E0C387] shadow">
            <Gift className="w-6 h-6" />
          </div>

          <h3 className="font-pinyon text-[46px] leading-none text-[#5A0000]">Wedding Gift</h3>
          <GoldDividerSVG className="w-36 h-5 mx-auto my-2" />

          <p className="mt-2 font-body text-xs sm:text-[13px] leading-relaxed text-[#5A0000]/85">
            Doa restu Anda merupakan karunia yang sangat berarti bagi kami. Namun jika memberi adalah
            ungkapan tanda kasih, kami akan senang hati menerimanya yang tentu akan semakin
            melengkapi kebahagiaan kami.
          </p>

          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="mt-6 inline-flex items-center gap-2 rounded-lg px-6 py-2.5 btn-maroon-gold font-body text-xs font-medium cursor-pointer"
          >
            {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            <span>{expanded ? 'Tutup' : 'Lihat Rekening'}</span>
          </button>

          {/* Expandable Bank Accounts & Physical Address */}
          {expanded && (
            <div className="mt-6 space-y-4 text-left animate-[fadeIn_0.35s_ease-out]">
              {accounts.map((acc) => {
                const isCopied = copiedKey === acc.accountNumber;
                return (
                  <div
                    key={acc.accountNumber}
                    className="rounded-2xl border border-[#D7BB83] bg-white p-4 shadow-sm"
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className="font-ui text-xs font-bold tracking-wider uppercase px-2.5 py-0.5 rounded bg-[#FFFAF5] border border-[#D7BB83]/60"
                        style={{ color: acc.accentColor }}
                      >
                        {acc.bank}
                      </span>
                      <span className="font-ui text-[10px] text-[#831919]/75 uppercase">
                        Transfer Bank
                      </span>
                    </div>
                    <p className="mt-3 font-serif-num text-2xl font-bold tracking-wider text-[#5A0000]">
                      {acc.accountNumber}
                    </p>
                    <p className="font-body text-xs text-[#5A0000]/80">
                      a.n. <span className="font-semibold">{acc.accountHolder}</span>
                    </p>
                    <button
                      type="button"
                      onClick={() => handleCopy(acc.accountNumber, acc.accountNumber)}
                      className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-[#D7BB83] bg-[#FFFAF5] py-2 font-ui text-[11px] font-medium text-[#5A0000] hover:bg-[#5A0000] hover:text-white transition cursor-pointer"
                    >
                      {isCopied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                          <span>Tersalin!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy Nomor Rekening</span>
                        </>
                      )}
                    </button>
                  </div>
                );
              })}

              {/* Physical Gift Card */}
              <div className="rounded-2xl border border-[#D7BB83] bg-white p-4 shadow-sm">
                <div className="flex items-center gap-1.5 text-[#5A0000]">
                  <MapPin className="w-4 h-4 text-[#831919]" />
                  <span className="font-display text-base font-bold">Kirim Kado</span>
                </div>
                <p className="mt-2 font-body text-xs leading-relaxed text-[#5A0000]/85">
                  {physicalAddress}
                </p>
                <button
                  type="button"
                  onClick={() => handleCopy(physicalAddress, 'address')}
                  className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-[#D7BB83] bg-[#FFFAF5] py-2 font-ui text-[11px] font-medium text-[#5A0000] hover:bg-[#5A0000] hover:text-white transition cursor-pointer"
                >
                  {copiedKey === 'address' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Alamat Tersalin!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy Alamat</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </div>
      </Reveal3D>
    </section>
  );
};
