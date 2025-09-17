export type ZodiacSign = {
  name: string;
  symbol: string;
  dates: string;
  element: 'fire' | 'earth' | 'air' | 'water';
  quality: 'cardinal' | 'fixed' | 'mutable';
  ruler: string;
  description: string;
  traits: string[];
  compatibility: string[];
  color: string;
};

export const zodiacSigns: ZodiacSign[] = [
  {
    name: "Aries",
    symbol: "♈",
    dates: "March 21 - April 19",
    element: "fire",
    quality: "cardinal",
    ruler: "Mars",
    description: "Aries is the first sign of the zodiac, and that is exactly how Arians like to be regarded: as the first. Aries is a fire sign and its natives are known for their energy, enthusiasm, and initiative.",
    traits: ["Courageous", "Determined", "Confident", "Enthusiastic", "Optimistic", "Honest", "Passionate"],
    compatibility: ["Leo", "Sagittarius", "Gemini", "Aquarius"],
    color: "#FF5757"
  },
  {
    name: "Taurus",
    symbol: "♉",
    dates: "April 20 - May 20",
    element: "earth",
    quality: "fixed",
    ruler: "Venus",
    description: "Taurus is an earth sign represented by the bull. Like their celestial spirit animal, Taureans enjoy relaxing in serene, bucolic environments surrounded by soft sounds, soothing aromas, and succulent flavors.",
    traits: ["Reliable", "Patient", "Practical", "Devoted", "Responsible", "Stable", "Persistent"],
    compatibility: ["Virgo", "Capricorn", "Cancer", "Pisces"],
    color: "#57C57C"
  },
  {
    name: "Gemini",
    symbol: "♊",
    dates: "May 21 - June 20",
    element: "air",
    quality: "mutable",
    ruler: "Mercury",
    description: "Gemini is an air sign represented by the twins. Appropriately, this air sign duality is interested in so many pursuits that it has to clone itself. Spontaneous, playful, and adorably erratic, Gemini is driven by its insatiable curiosity.",
    traits: ["Gentle", "Affectionate", "Curious", "Adaptable", "Ability to learn quickly", "Versatile", "Communicative"],
    compatibility: ["Libra", "Aquarius", "Aries", "Leo"],
    color: "#FFDE59"
  },
  {
    name: "Cancer",
    symbol: "♋",
    dates: "June 21 - July 22",
    element: "water",
    quality: "cardinal",
    ruler: "Moon",
    description: "Cancer is a water sign represented by the crab. Like the hard-shelled crustacean, Cancers are known to possess a tough exterior that hides their soft, tender interior. Deeply intuitive and sentimental, Cancer can be one of the most challenging zodiac signs to get to know.",
    traits: ["Tenacious", "Highly imaginative", "Loyal", "Emotional", "Sympathetic", "Persuasive", "Nurturing"],
    compatibility: ["Scorpio", "Pisces", "Taurus", "Virgo"],
    color: "#5DADE2"
  },
  {
    name: "Leo",
    symbol: "♌",
    dates: "July 23 - August 22",
    element: "fire",
    quality: "fixed",
    ruler: "Sun",
    description: "Leo is a fire sign represented by the lion. These are the kings and queens of the celestial jungle. Leos are passionate, loyal, and infamously dramatic. They are exceptionally proud and often celebrate themselves.",
    traits: ["Creative", "Passionate", "Generous", "Warm-hearted", "Cheerful", "Humorous", "Protective"],
    compatibility: ["Aries", "Sagittarius", "Gemini", "Libra"],
    color: "#FF9F56"
  },
  {
    name: "Virgo",
    symbol: "♍",
    dates: "August 23 - September 22",
    element: "earth",
    quality: "mutable",
    ruler: "Mercury",
    description: "Virgo is an earth sign represented by the goddess of wheat and agriculture. This earth sign is known for being practical, sensible, and loyal. Above all else, Virgos want to help. They are kind, gentle, and supportive friends and lovers.",
    traits: ["Loyal", "Analytical", "Kind", "Hardworking", "Practical", "Detail-oriented", "Modest"],
    compatibility: ["Taurus", "Capricorn", "Cancer", "Scorpio"],
    color: "#A569BD"
  },
  {
    name: "Libra",
    symbol: "♎",
    dates: "September 23 - October 22",
    element: "air",
    quality: "cardinal",
    ruler: "Venus",
    description: "Libra is an air sign represented by the scales, an association that reflects Libra's fixation on balance and harmony. Libra is obsessed with symmetry and strives to create equilibrium in all areas of life.",
    traits: ["Diplomatic", "Fair-minded", "Social", "Cooperative", "Gracious", "Balanced", "Idealistic"],
    compatibility: ["Gemini", "Aquarius", "Leo", "Sagittarius"],
    color: "#5DADE2"
  },
  {
    name: "Scorpio",
    symbol: "♏",
    dates: "October 23 - November 21",
    element: "water",
    quality: "fixed",
    ruler: "Pluto, Mars",
    description: "Scorpio is a water sign represented by the scorpion. Scorpios are known for their intensity, passion, and mysterious nature. They are determined and decisive, and will research until they find out the truth.",
    traits: ["Resourceful", "Brave", "Passionate", "Stubborn", "Determined", "Mysterious", "Loyal"],
    compatibility: ["Cancer", "Pisces", "Capricorn", "Virgo"],
    color: "#8E44AD"
  },
  {
    name: "Sagittarius",
    symbol: "♐",
    dates: "November 22 - December 21",
    element: "fire",
    quality: "mutable",
    ruler: "Jupiter",
    description: "Sagittarius is a fire sign represented by the archer. Sagittarians are always on a quest for knowledge. The last fire sign of the zodiac, Sagittarius launches its many pursuits like blazing arrows, chasing after geographical, intellectual, and spiritual adventures.",
    traits: ["Generous", "Idealistic", "Great sense of humor", "Adventurous", "Enthusiastic", "Optimistic", "Freedom-loving"],
    compatibility: ["Aries", "Leo", "Libra", "Aquarius"],
    color: "#FF7B2C"
  },
  {
    name: "Capricorn",
    symbol: "♑",
    dates: "December 22 - January 19",
    element: "earth",
    quality: "cardinal",
    ruler: "Saturn",
    description: "Capricorn is an earth sign represented by the sea goat, a mythological creature with the body of a goat and the tail of a fish. Capricorns are skilled at navigating both the material and emotional realms. They are masters of self-control and have the ability to lead the way, make solid and realistic plans, and manage many people who work for them at any time.",
    traits: ["Responsible", "Disciplined", "Self-control", "Good managers", "Practical", "Patient", "Ambitious"],
    compatibility: ["Taurus", "Virgo", "Scorpio", "Pisces"],
    color: "#566573"
  },
  {
    name: "Aquarius",
    symbol: "♒",
    dates: "January 20 - February 18",
    element: "air",
    quality: "fixed",
    ruler: "Uranus, Saturn",
    description: "Aquarius is an air sign represented by the water bearer, the mystical healer who bestows water, or life, upon the land. Innovative, progressive, and shamelessly revolutionary, Aquarius is represented by the water bearer, a symbol of the Gods bringing nourishment to the Earth.",
    traits: ["Progressive", "Original", "Independent", "Humanitarian", "Inventive", "Logical", "Intellectual"],
    compatibility: ["Gemini", "Libra", "Aries", "Sagittarius"],
    color: "#3498DB"
  },
  {
    name: "Pisces",
    symbol: "♓",
    dates: "February 19 - March 20",
    element: "water",
    quality: "mutable",
    ruler: "Neptune, Jupiter",
    description: "Pisces is a water sign represented by two fish swimming in opposite directions, symbolizing the constant division of Pisces' attention between fantasy and reality. As the final sign in the zodiac, Pisces has absorbed every lesson — the joys and the pain, the hopes and the fears — learned by all of the other signs.",
    traits: ["Compassionate", "Artistic", "Intuitive", "Gentle", "Wise", "Musical", "Empathetic"],
    compatibility: ["Cancer", "Scorpio", "Taurus", "Capricorn"],
    color: "#76D7C4"
  }
];