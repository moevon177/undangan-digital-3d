import React, { useEffect, useState } from 'react';
import { CheckCircle2, ChevronLeft, ChevronRight, MessageSquareHeart, Send, Users } from 'lucide-react';
import { INITIAL_WISHES, WishItem } from '../data/weddingConfig';
import { GoldDividerSVG } from './OrnamentSVGs';
import { Reveal3D } from './Reveal3D';

interface RsvpWishesSectionProps {
  guestName: string;
}

const STORAGE_KEY_WISHES = 'java_dynasty_3d_wishes_v1';
const STORAGE_KEY_RSVP = 'java_dynasty_3d_rsvp_v1';

export const RsvpWishesSection: React.FC<RsvpWishesSectionProps> = ({ guestName }) => {
  const defaultName = guestName === 'Tamu Undangan' ? '' : guestName;

  // RSVP State
  const [rsvpName, setRsvpName] = useState(defaultName);
  const [rsvpStatus, setRsvpStatus] = useState<'Hadir' | 'Tidak Hadir'>('Hadir');
  const [rsvpCount, setRsvpCount] = useState<'1 Orang' | '2 Orang'>('1 Orang');
  const [rsvpSubmitted, setRsvpSubmitted] = useState(false);

  // Wishes State
  const [wishes, setWishes] = useState<WishItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_WISHES);
      if (saved) {
        const parsed = JSON.parse(saved) as WishItem[];
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return INITIAL_WISHES;
  });

  const [wishName, setWishName] = useState(defaultName);
  const [wishAttendance, setWishAttendance] = useState<'Hadir' | 'Tidak Hadir'>('Hadir');
  const [wishMessage, setWishMessage] = useState('');
  const [wishSuccess, setWishSuccess] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  const pageSize = 4;
  const totalPages = Math.max(1, Math.ceil(wishes.length / pageSize));
  const paginatedWishes = wishes.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const hadirCount = wishes.filter((w) => w.attendance === 'Hadir').length;
  const tidakHadirCount = wishes.filter((w) => w.attendance === 'Tidak Hadir').length;

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_WISHES, JSON.stringify(wishes));
    } catch {
      // ignore storage errors
    }
  }, [wishes]);

  const handleRsvpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rsvpName.trim()) return;
    try {
      localStorage.setItem(
        STORAGE_KEY_RSVP,
        JSON.stringify({
          name: rsvpName.trim(),
          status: rsvpStatus,
          count: rsvpCount,
          submittedAt: new Date().toISOString(),
        })
      );
    } catch {
      // ignore
    }
    setRsvpSubmitted(true);
    window.setTimeout(() => setRsvpSubmitted(false), 4000);
  };

  const handleWishSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!wishName.trim() || !wishMessage.trim()) return;

    const newWish: WishItem = {
      id: `wish-${Date.now()}`,
      name: wishName.trim(),
      attendance: wishAttendance,
      message: wishMessage.trim(),
      createdAt: 'Baru saja',
    };

    setWishes((prev) => [newWish, ...prev]);
    setWishMessage('');
    setCurrentPage(1);
    setWishSuccess(true);
    window.setTimeout(() => setWishSuccess(false), 3500);
  };

  return (
    <section
      id="rsvp"
      className="relative py-14 px-5 z-10"
      style={{
        background: 'linear-gradient(180deg, #C9B497 0%, #B39D7F 55%, #A38F72 100%)',
      }}
    >
      {/* Konfirmasi Kehadiran (RSVP) Card */}
      <Reveal3D variant="fade-up" className="max-w-[420px] mx-auto">
        <div className="rounded-[24px] border-2 border-[#E0C387] bg-white/95 p-6 shadow-xl">
          <div className="text-center">
            <div className="inline-flex items-center gap-1.5 text-[#831919]">
              <Users className="w-4 h-4" />
              <span className="font-ui text-[11px] font-semibold tracking-widest uppercase">
                RSVP
              </span>
            </div>
            <h3 className="mt-1 font-pinyon text-4xl text-[#5A0000]">Konfirmasi Kehadiran</h3>
            <GoldDividerSVG className="w-32 h-5 mx-auto my-1.5" />
          </div>

          <form onSubmit={handleRsvpSubmit} className="mt-4 space-y-3.5 text-left">
            <div>
              <label className="block font-ui text-xs font-medium text-[#5A0000] mb-1">
                Nama Tamu
              </label>
              <input
                type="text"
                required
                value={rsvpName}
                onChange={(e) => setRsvpName(e.target.value)}
                placeholder="Masukkan nama Anda"
                className="w-full rounded-lg border border-[#D7BB83] bg-[#FFFAF5] px-3.5 py-2.5 font-body text-sm text-[#5A0000] focus:border-[#5A0000] focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-ui text-xs font-medium text-[#5A0000] mb-1">
                Konfirmasi
              </label>
              <select
                value={rsvpStatus}
                onChange={(e) => setRsvpStatus(e.target.value as 'Hadir' | 'Tidak Hadir')}
                className="w-full rounded-lg border border-[#D7BB83] bg-[#FFFAF5] px-3.5 py-2.5 font-body text-sm text-[#5A0000] focus:border-[#5A0000] focus:outline-none"
              >
                <option value="Hadir">Iya, saya bisa hadir</option>
                <option value="Tidak Hadir">Maaf, saya tidak bisa hadir</option>
              </select>
            </div>

            {rsvpStatus === 'Hadir' && (
              <div>
                <label className="block font-ui text-xs font-medium text-[#5A0000] mb-1.5">
                  Jumlah Kehadiran
                </label>
                <div className="grid grid-cols-2 gap-2.5">
                  {(['1 Orang', '2 Orang'] as const).map((option) => (
                    <label
                      key={option}
                      className={`flex items-center justify-center gap-2 rounded-lg border py-2 px-3 font-body text-xs cursor-pointer transition ${
                        rsvpCount === option
                          ? 'border-[#5A0000] bg-[#5A0000] text-white'
                          : 'border-[#D7BB83] bg-[#FFFAF5] text-[#5A0000]'
                      }`}
                    >
                      <input
                        type="radio"
                        name="rsvpCount"
                        value={option}
                        checked={rsvpCount === option}
                        onChange={() => setRsvpCount(option)}
                        className="sr-only"
                      />
                      <span>{option}</span>
                    </label>
                  ))}
                </div>
              </div>
            )}

            <button
              type="submit"
              className="w-full rounded-lg py-2.5 btn-maroon-gold font-body text-xs font-semibold tracking-wider uppercase cursor-pointer"
            >
              Kirim Konfirmasi
            </button>

            {rsvpSubmitted && (
              <div className="flex items-center justify-center gap-1.5 rounded-lg bg-emerald-50 border border-emerald-200 px-3 py-2 text-xs font-ui text-emerald-800">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>Terima kasih! Konfirmasi kehadiran Anda telah tersimpan.</span>
              </div>
            )}
          </form>
        </div>
      </Reveal3D>

      {/* Ucapan & Doa (Wishes) Card */}
      <Reveal3D variant="fade-up" delayMs={120} className="max-w-[420px] mx-auto mt-8">
        <div className="rounded-[24px] border-2 border-[#E0C387] bg-white/95 p-6 shadow-xl">
          <div className="text-center">
            <div className="inline-flex items-center gap-1.5 text-[#831919]">
              <MessageSquareHeart className="w-4 h-4" />
              <span className="font-ui text-[11px] font-semibold tracking-widest uppercase">
                Wishes
              </span>
            </div>
            <h3 className="mt-1 font-pinyon text-4xl text-[#5A0000]">Ucapan &amp; Doa</h3>
            <p className="mt-1 font-body text-xs text-[#5A0000]/75">
              Berikan doa terbaik untuk kedua mempelai
            </p>

            {/* Attendance Summary Badges */}
            <div className="mt-3 grid grid-cols-2 gap-2.5">
              <div className="rounded-lg bg-[#5A0000]/8 border border-[#D7BB83]/60 py-2">
                <p className="font-serif-num text-xl font-bold text-[#5A0000]">{hadirCount}</p>
                <p className="font-ui text-[10px] text-[#831919] uppercase">Hadir</p>
              </div>
              <div className="rounded-lg bg-[#5A0000]/8 border border-[#D7BB83]/60 py-2">
                <p className="font-serif-num text-xl font-bold text-[#5A0000]">{tidakHadirCount}</p>
                <p className="font-ui text-[10px] text-[#831919] uppercase">Berhalangan</p>
              </div>
            </div>
          </div>

          <form onSubmit={handleWishSubmit} className="mt-5 space-y-3 text-left">
            <input
              type="text"
              required
              value={wishName}
              onChange={(e) => setWishName(e.target.value)}
              placeholder="Nama Anda"
              className="w-full rounded-lg border border-[#D7BB83] bg-[#FFFAF5] px-3.5 py-2 font-body text-sm text-[#5A0000] focus:border-[#5A0000] focus:outline-none"
            />
            <select
              value={wishAttendance}
              onChange={(e) => setWishAttendance(e.target.value as 'Hadir' | 'Tidak Hadir')}
              className="w-full rounded-lg border border-[#D7BB83] bg-[#FFFAF5] px-3.5 py-2 font-body text-sm text-[#5A0000] focus:border-[#5A0000] focus:outline-none"
            >
              <option value="Hadir">Hadir</option>
              <option value="Tidak Hadir">Tidak Hadir</option>
            </select>
            <div>
              <textarea
                rows={3}
                maxLength={500}
                required
                value={wishMessage}
                onChange={(e) => setWishMessage(e.target.value)}
                placeholder="Tulis ucapan & doa restu..."
                className="w-full rounded-lg border border-[#D7BB83] bg-[#FFFAF5] px-3.5 py-2 font-body text-sm text-[#5A0000] focus:border-[#5A0000] focus:outline-none resize-none"
              />
              <div className="text-right font-ui text-[10px] text-[#831919]/70">
                {500 - wishMessage.length} karakter tersisa
              </div>
            </div>

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg py-2.5 btn-maroon-gold font-body text-xs font-semibold tracking-wider uppercase cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Kirim Ucapan</span>
            </button>

            {wishSuccess && (
              <p className="text-center font-ui text-xs text-emerald-700">
                Ucapan Anda berhasil ditambahkan!
              </p>
            )}
          </form>

          {/* Guestbook Wishes List */}
          <div className="mt-6 space-y-3 border-t border-[#D7BB83]/50 pt-5">
            {paginatedWishes.map((wish) => (
              <div
                key={wish.id}
                className="rounded-xl border border-[#D7BB83]/60 bg-[#FFFAF5] p-3.5 text-left"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-base font-bold text-[#5A0000]">
                    {wish.name}
                  </span>
                  <span
                    className={`rounded-full px-2 py-0.5 font-ui text-[10px] font-medium ${
                      wish.attendance === 'Hadir'
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    {wish.attendance}
                  </span>
                </div>
                <p className="mt-1.5 font-body text-xs leading-relaxed text-[#5A0000]/90">
                  {wish.message}
                </p>
                <p className="mt-1.5 font-ui text-[10px] text-[#831919]/65">{wish.createdAt}</p>
              </div>
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="mt-4 flex items-center justify-between text-xs font-ui text-[#5A0000]">
              <button
                type="button"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                className="inline-flex items-center gap-1 rounded-md border border-[#D7BB83] px-2.5 py-1 disabled:opacity-40 cursor-pointer"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                <span>Prev</span>
              </button>
              <span>
                Halaman {currentPage} / {totalPages}
              </span>
              <button
                type="button"
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                className="inline-flex items-center gap-1 rounded-md border border-[#D7BB83] px-2.5 py-1 disabled:opacity-40 cursor-pointer"
              >
                <span>Next</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      </Reveal3D>
    </section>
  );
};
