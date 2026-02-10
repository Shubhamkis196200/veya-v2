import { ZodiacSigns } from '../constants/theme';

export function getSunSign(month: number, day: number): typeof ZodiacSigns[0] {
  const dates: [number, number, number][] = [
    [1, 20, 10],  // Aquarius starts Jan 20
    [2, 19, 11],  // Pisces starts Feb 19
    [3, 21, 0],   // Aries starts Mar 21
    [4, 20, 1],   // Taurus starts Apr 20
    [5, 21, 2],   // Gemini starts May 21
    [6, 21, 3],   // Cancer starts Jun 21
    [7, 23, 4],   // Leo starts Jul 23
    [8, 23, 5],   // Virgo starts Aug 23
    [9, 23, 6],   // Libra starts Sep 23
    [10, 23, 7],  // Scorpio starts Oct 23
    [11, 22, 8],  // Sagittarius starts Nov 22
    [12, 22, 9],  // Capricorn starts Dec 22
  ];

  let signIndex = 9; // default Capricorn
  for (const [m, d, idx] of dates) {
    if (month === m && day >= d) signIndex = idx;
    else if (month === m + 1 && day < dates[dates.indexOf([m, d, idx]) + 1]?.[1]) signIndex = idx;
  }

  // Simplified: direct lookup
  if ((month === 3 && day >= 21) || (month === 4 && day <= 19)) signIndex = 0;
  else if ((month === 4 && day >= 20) || (month === 5 && day <= 20)) signIndex = 1;
  else if ((month === 5 && day >= 21) || (month === 6 && day <= 20)) signIndex = 2;
  else if ((month === 6 && day >= 21) || (month === 7 && day <= 22)) signIndex = 3;
  else if ((month === 7 && day >= 23) || (month === 8 && day <= 22)) signIndex = 4;
  else if ((month === 8 && day >= 23) || (month === 9 && day <= 22)) signIndex = 5;
  else if ((month === 9 && day >= 23) || (month === 10 && day <= 22)) signIndex = 6;
  else if ((month === 10 && day >= 23) || (month === 11 && day <= 21)) signIndex = 7;
  else if ((month === 11 && day >= 22) || (month === 12 && day <= 21)) signIndex = 8;
  else if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) signIndex = 9;
  else if ((month === 1 && day >= 20) || (month === 2 && day <= 18)) signIndex = 10;
  else if ((month === 2 && day >= 19) || (month === 3 && day <= 20)) signIndex = 11;

  return ZodiacSigns[signIndex];
}

export function getMoonPhase(): { name: string; emoji: string; description: string } {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth() + 1;
  const day = now.getDate();
  
  let c = 0, e = 0, jd = 0, b = 0;
  if (month < 3) {
    c = 365.25 * (year - 1);
    e = 30.6 * (month + 13);
  } else {
    c = 365.25 * year;
    e = 30.6 * (month + 1);
  }
  jd = c + e + day - 694039.09;
  jd /= 29.5305882;
  b = Math.floor(jd);
  jd -= b;
  b = Math.round(jd * 8);
  if (b >= 8) b = 0;

  const phases = [
    { name: 'New Moon', emoji: '🌑', description: 'Set intentions and plant seeds for new beginnings.' },
    { name: 'Waxing Crescent', emoji: '🌒', description: 'Build momentum and take the first steps toward your goals.' },
    { name: 'First Quarter', emoji: '🌓', description: 'Take decisive action and overcome challenges.' },
    { name: 'Waxing Gibbous', emoji: '🌔', description: 'Refine your approach and trust the process.' },
    { name: 'Full Moon', emoji: '🌕', description: 'Celebrate achievements and release what no longer serves you.' },
    { name: 'Waning Gibbous', emoji: '🌖', description: 'Share wisdom and express gratitude.' },
    { name: 'Last Quarter', emoji: '🌗', description: 'Let go, forgive, and make space for renewal.' },
    { name: 'Waning Crescent', emoji: '🌘', description: 'Rest, reflect, and prepare for the next cycle.' },
  ];

  return phases[b];
}

export function getDailyReading(sign: typeof ZodiacSigns[0]) {
  const readings = [
    `The stars align in your favor today, ${sign.name}. Your natural ${sign.element.toLowerCase()} energy is amplified, bringing clarity to a situation that's been on your mind.`,
    `A powerful cosmic shift is happening in your chart, ${sign.name}. Pay attention to your intuition — it's especially sharp right now.`,
    `Today brings an opportunity for deep connection, ${sign.name}. Your ${sign.element.toLowerCase()} nature draws others to you. Be open to unexpected conversations.`,
    `The universe is sending you a message of patience, ${sign.name}. What you've been working toward is closer than you think. Trust the timing.`,
    `Your creative energy is through the roof today, ${sign.name}. Channel your ${sign.element.toLowerCase()} spirit into something that brings you joy.`,
  ];
  const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000);
  return readings[dayOfYear % readings.length];
}

export function getDailyEnergy(): number {
  const day = new Date().getDate();
  return 60 + (day * 7) % 35; // 60-95 range
}

export function getLuckyNumber(): number {
  const day = new Date().getDate();
  return ((day * 13) % 99) + 1;
}

export function getDailyColor(): string {
  const colors = ['Lavender', 'Rose Gold', 'Ocean Blue', 'Emerald', 'Amber', 'Pearl White', 'Sage'];
  const day = new Date().getDate();
  return colors[day % colors.length];
}

export function getDailyMood(): string {
  const moods = ['Reflective ✨', 'Energized ⚡', 'Creative 🎨', 'Peaceful 🕊️', 'Adventurous 🌟', 'Romantic 💫', 'Focused 🎯'];
  const day = new Date().getDate();
  return moods[day % moods.length];
}
