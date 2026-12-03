import { WEDDING_CONFIG } from '../data/weddingConfig';

export function getGuestNameFromUrl(): string {
  if (typeof window === 'undefined') return 'Tamu Undangan';

  try {
    const params = new URLSearchParams(window.location.search);
    const raw = params.get('to') || params.get('tamu') || params.get('guest') || '';
    const cleaned = raw.replace(/\+/g, ' ').trim();
    if (!cleaned) return 'Tamu Undangan';
    return cleaned.slice(0, 64);
  } catch {
    return 'Tamu Undangan';
  }
}

export function buildGuestShareUrl(guestName: string): string {
  if (typeof window === 'undefined') return '';
  const url = new URL(window.location.href);
  const trimmed = guestName.trim();
  if (trimmed) {
    url.searchParams.set('to', trimmed);
  } else {
    url.searchParams.delete('to');
  }
  return url.toString();
}

export function buildWhatsAppShareUrl(guestName: string): string {
  const shareLink = buildGuestShareUrl(guestName);
  const { brideNick, groomNick } = WEDDING_CONFIG.couple;
  const { displayDate, venueName } = WEDDING_CONFIG.event;
  const recipient = guestName.trim() || 'Bapak/Ibu/Saudara/i';

  const message = [
    `Assalamu'alaikum Wr. Wb.`,
    ``,
    `Kepada Yth. *${recipient}*,`,
    `Tanpa mengurangi rasa hormat, perkenankan kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara pernikahan kami:`,
    ``,
    `*${brideNick} & ${groomNick}*`,
    `${displayDate} · ${venueName}`,
    ``,
    `Buka Undangan Digital 3D:`,
    shareLink,
    ``,
    `Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu.`,
  ].join('\n');

  return `https://wa.me/?text=${encodeURIComponent(message)}`;
}
