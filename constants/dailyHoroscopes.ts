export type DailyHoroscope = {
  sign: string;
  date: string;
  content: string;
  mood: string;
  lucky_number: number;
  lucky_time: string;
  compatibility: string;
};

// Mock data for daily horoscopes
export const dailyHoroscopes: Record<string, DailyHoroscope> = {
  aries: {
    sign: "Aries",
    date: "May 30, 2025",
    content: "Today is a day of new beginnings, Aries. Your natural leadership abilities are heightened, making it an excellent time to start projects or take initiative in group settings. Trust your instincts, but be mindful not to come across as too aggressive. Balance your fiery energy with some thoughtful planning.",
    mood: "Energetic",
    lucky_number: 7,
    lucky_time: "8:30 AM",
    compatibility: "Leo"
  },
  taurus: {
    sign: "Taurus",
    date: "May 30, 2025",
    content: "Financial matters take center stage today, Taurus. Your practical approach to money management will serve you well. Consider reviewing your budget or making a long-term investment plan. In relationships, your stability and reliability are your greatest assets.",
    mood: "Grounded",
    lucky_number: 4,
    lucky_time: "2:15 PM",
    compatibility: "Virgo"
  },
  gemini: {
    sign: "Gemini",
    date: "May 30, 2025",
    content: "Communication flows easily for you today, Gemini. Your words have power, so use them wisely. It's an excellent day for writing, speaking, or negotiating. Social connections bring unexpected opportunities, so don't hesitate to network and share your ideas with others.",
    mood: "Expressive",
    lucky_number: 3,
    lucky_time: "11:00 AM",
    compatibility: "Libra"
  },
  cancer: {
    sign: "Cancer",
    date: "May 30, 2025",
    content: "Your emotional intuition is particularly strong today, Cancer. Pay attention to your dreams and inner feelings as they contain valuable guidance. Home and family matters may require your attention, bringing both challenges and rewards. Take time for self-care and emotional processing.",
    mood: "Intuitive",
    lucky_number: 2,
    lucky_time: "7:45 PM",
    compatibility: "Scorpio"
  },
  leo: {
    sign: "Leo",
    date: "May 30, 2025",
    content: "The spotlight is on you today, Leo. Your natural charisma draws people to your side, and your creative ideas receive positive recognition. It's an excellent day for performance, presentation, or simply enjoying being the center of attention. Romance may also be highlighted.",
    mood: "Confident",
    lucky_number: 1,
    lucky_time: "12:30 PM",
    compatibility: "Aries"
  },
  virgo: {
    sign: "Virgo",
    date: "May 30, 2025",
    content: "Details matter more than usual today, Virgo. Your analytical skills are sharp, making it an ideal time for problem-solving or organizing. Health matters may come into focus—consider reviewing your wellness routines. Your helpfulness will be appreciated by colleagues and loved ones.",
    mood: "Analytical",
    lucky_number: 5,
    lucky_time: "9:15 AM",
    compatibility: "Taurus"
  },
  libra: {
    sign: "Libra",
    date: "May 30, 2025",
    content: "Harmony and balance are your themes today, Libra. Relationships of all kinds are highlighted, bringing opportunities for deeper connection and resolution of conflicts. Your diplomatic skills are in high demand. Aesthetic pursuits and beauty-related activities are also favored.",
    mood: "Harmonious",
    lucky_number: 6,
    lucky_time: "4:45 PM",
    compatibility: "Gemini"
  },
  scorpio: {
    sign: "Scorpio",
    date: "May 30, 2025",
    content: "Transformation is in the air for you today, Scorpio. You may feel drawn to explore deeper aspects of yourself or situations around you. Your investigative nature leads to important discoveries. Financial matters may require your attention, potentially bringing unexpected gains.",
    mood: "Intense",
    lucky_number: 9,
    lucky_time: "8:00 PM",
    compatibility: "Cancer"
  },
  sagittarius: {
    sign: "Sagittarius",
    date: "May 30, 2025",
    content: "Adventure calls to you today, Sagittarius. Your horizons are expanding, whether through travel, education, or new philosophical insights. Optimism carries you forward, but be careful not to overcommit or promise more than you can deliver. Freedom and independence are important themes.",
    mood: "Adventurous",
    lucky_number: 3,
    lucky_time: "3:30 PM",
    compatibility: "Aquarius"
  },
  capricorn: {
    sign: "Capricorn",
    date: "May 30, 2025",
    content: "Professional matters take priority today, Capricorn. Your ambition and discipline set you apart, potentially leading to recognition from superiors. Long-term goals come into sharper focus. Balance your work drive with attention to personal relationships to maintain overall harmony.",
    mood: "Ambitious",
    lucky_number: 8,
    lucky_time: "10:00 AM",
    compatibility: "Virgo"
  },
  aquarius: {
    sign: "Aquarius",
    date: "May 30, 2025",
    content: "Innovation is your keyword today, Aquarius. Your unique perspective leads to breakthrough ideas that others find inspiring. Social connections, particularly in group settings, bring fulfillment and opportunity. Humanitarian concerns may also draw your attention and energy.",
    mood: "Inventive",
    lucky_number: 11,
    lucky_time: "2:00 PM",
    compatibility: "Sagittarius"
  },
  pisces: {
    sign: "Pisces",
    date: "May 30, 2025",
    content: "Your imagination and spiritual sensitivity are heightened today, Pisces. Creative pursuits flow naturally, and meditation or other spiritual practices bring particular benefits. Boundaries may be blurred in relationships—clarity in communication helps avoid misunderstandings.",
    mood: "Dreamy",
    lucky_number: 7,
    lucky_time: "6:15 PM",
    compatibility: "Scorpio"
  }
};