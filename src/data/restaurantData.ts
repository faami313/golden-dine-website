export type MenuCategory = 'Starters' | 'Main Course' | 'Desserts' | 'Drinks';

export type CulinaryArtMotif =
  | 'scallops'
  | 'oyster'
  | 'burrata'
  | 'wagyu'
  | 'turbot'
  | 'risotto'
  | 'chocolate'
  | 'millefeuille'
  | 'souffle'
  | 'cocktail'
  | 'champagne'
  | 'espresso';

export interface DishItem {
  id: string;
  name: string;
  category: MenuCategory;
  description: string;
  price: string;
  image?: string;
  motif: CulinaryArtMotif;
  isChefSpecial?: boolean;
  pairing: string;
  originNote: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  subtitle: string;
  caption: string;
  image: string;
}

export const IMAGES = {
  heroInterior: '/src/assets/images/hero_golden_dine_interior_1796187331201.jpg',
  scallops: '/src/assets/images/dish_scallops_saffron_1796187330751.jpg',
  wagyu: '/src/assets/images/dish_wagyu_truffle_1796187332361.jpg',
  dessert: '/src/assets/images/dish_chocolate_gold_dessert_1796187332409.jpg',
  cocktail: '/src/assets/images/cocktail_smoked_old_fashioned_1796187333531.jpg',
  chefPortrait: '/src/assets/images/chef_executive_portrait_1796187333318.jpg',
} as const;

export const MENU_CATEGORIES: MenuCategory[] = [
  'Starters',
  'Main Course',
  'Desserts',
  'Drinks',
];

export const MENU_ITEMS: DishItem[] = [
  // Starters
  {
    id: 'hokkaido-scallops',
    name: 'Hokkaido Sea Scallops',
    category: 'Starters',
    description:
      'Pan-seared diver scallops resting in warm saffron beurre blanc, crowned with Imperial Ossetra caviar and sea fennel.',
    price: '$42',
    image: IMAGES.scallops,
    motif: 'scallops',
    isChefSpecial: true,
    pairing: '2018 Puligny-Montrachet 1er Cru',
    originNote: 'Wild-harvested off the northern coast of Hokkaido.',
  },
  {
    id: 'normandy-oysters',
    name: 'Gillardeau Oysters & Champagne',
    category: 'Starters',
    description:
      'Chilled No. 2 oysters on crushed ice with Champagne mignonette pearls, Meyer lemon oil, and pickled shallot.',
    price: '$36',
    motif: 'oyster',
    pairing: 'Krug Grande Cuvée 171ème Édition',
    originNote: 'Matured in Marennes-Oléron clear-water beds.',
  },
  {
    id: 'truffle-burrata',
    name: 'Black Truffle Pugliese Burrata',
    category: 'Starters',
    description:
      'Artisanal cream-filled burrata with roasted heirloom figs, aged 25-year Modena balsamic, and shaved Périgord truffle.',
    price: '$34',
    motif: 'burrata',
    pairing: '2020 Gavi di Gavi La Scolca',
    originNote: 'Hand-spun daily and flown fresh from Andria.',
  },

  // Main Course
  {
    id: 'miyazaki-wagyu',
    name: 'A5 Miyazaki Wagyu Tenderloin',
    category: 'Main Course',
    description:
      'Binchotan-charred tenderloin finished with smoked bone marrow jus, black Périgord truffle, and 24k edible gold leaf.',
    price: '$148',
    image: IMAGES.wagyu,
    motif: 'wagyu',
    isChefSpecial: true,
    pairing: '2016 Château Margaux Pavillon Rouge',
    originNote: 'Certified A5 BMS 11 marbling from Miyazaki Prefecture.',
  },
  {
    id: 'wild-turbot',
    name: 'Wild Brittany Turbot',
    category: 'Main Course',
    description:
      'Butter-poached fillet of wild turbot with braised fennel, Normandy cider velouté, and crispy caper blossoms.',
    price: '$86',
    motif: 'turbot',
    pairing: '2019 Meursault Les Narvaux',
    originNote: 'Line-caught in the cold Atlantic waters off Brittany.',
  },
  {
    id: 'acquerello-risotto',
    name: 'Saffron & Gold Acquerello Risotto',
    category: 'Main Course',
    description:
      'Seven-year aged carnaroli rice simmered in wild mushroom consommé, Parmigiano Reggiano 36-month, and white Alba truffle.',
    price: '$74',
    motif: 'risotto',
    isChefSpecial: true,
    pairing: '2017 Barolo Cannubi, Piedmont',
    originNote: 'Cultivated at Tenuta Colombara in Piedmont.',
  },

  // Desserts
  {
    id: 'valrhona-sphere',
    name: '24K Valrhona Obsidian Sphere',
    category: 'Desserts',
    description:
      'Tempered 70% Guanaja dark chocolate dome filled with roasted Piedmont hazelnut praline, salted caramel, and gold leaf.',
    price: '$32',
    image: IMAGES.dessert,
    motif: 'chocolate',
    isChefSpecial: true,
    pairing: '1998 Château d’Yquem Sauternes (Glass)',
    originNote: 'Single-origin dark couverture tempered tableside.',
  },
  {
    id: 'vanilla-millefeuille',
    name: 'Tahitian Vanilla Mille-Feuille',
    category: 'Desserts',
    description:
      'Caramelized inverted puff pastry layered with whipped Madagascar-Tahitian vanilla bean diplomat cream and toasted almond.',
    price: '$26',
    motif: 'millefeuille',
    pairing: '20-Year Tawny Port, Douro Valley',
    originNote: 'Baked to order every twenty minutes in our pastry kitchen.',
  },
  {
    id: 'grand-marnier-souffle',
    name: 'Warm Grand Marnier Soufflé',
    category: 'Desserts',
    description:
      'Airy caramelized orange liqueur soufflé served with cold Tahitian vanilla crème anglaise poured tableside.',
    price: '$28',
    motif: 'souffle',
    pairing: 'Hennessy Paradis Imperial Digestif',
    originNote: 'Prepared individually; kindly allow 20 minutes.',
  },

  // Drinks
  {
    id: 'smoked-old-fashioned',
    name: 'Amber Hearth Smoked Old Fashioned',
    category: 'Drinks',
    description:
      'Japanese single-malt whisky infused with cedarwood smoke, Demerara reduction, walnut bitters, and charred blood orange.',
    price: '$34',
    image: IMAGES.cocktail,
    motif: 'cocktail',
    isChefSpecial: true,
    pairing: 'Served over hand-carved crystal ice',
    originNote: 'Smoked tableside under hand-blown glass.',
  },
  {
    id: 'champagne-flight',
    name: 'Prestige Vintage Champagne Flight',
    category: 'Drinks',
    description:
      'Guided tasting of three Grand Cru grower and maison cuvées curated by our Head Sommelier.',
    price: '$95',
    motif: 'champagne',
    pairing: 'Complements Starters & Seafood',
    originNote: 'Poured via Coravin from our temperature-controlled vault.',
  },
  {
    id: 'gold-espresso-elixir',
    name: 'Reserve XO Espresso Nocturne',
    category: 'Drinks',
    description:
      'Single-origin Ethiopian espresso shaken with aged Cognac XO, Madagascar vanilla syrup, and dark cacao dust.',
    price: '$29',
    motif: 'espresso',
    pairing: 'Ideal accompaniment to Patisserie',
    originNote: 'Small-batch beans roasted weekly for Golden Dine.',
  },
];

export const SIGNATURE_DISH_IDS = [
  'hokkaido-scallops',
  'miyazaki-wagyu',
  'valrhona-sphere',
];

export const CHEF_PROFILE = {
  name: 'Antoine Dubois',
  title: 'Executive Chef & Culinary Director',
  tenure: '18 Years in Michelin-Starred Kitchens across Paris, Lyon & New York',
  quote:
    'True luxury on the plate is never loud. It is the discipline of fire, time, and ingredients harvested at their exact peak.',
  bio: 'Trained in the classical French brigade tradition of Lyon before refining his minimalist aesthetic in Kyoto and Manhattan, Chef Antoine Dubois leads Golden Dine with a singular devotion to provenance. Every sauce begins with forty-eight-hour reductions, every protein is aged in-house, and every course arrives with quiet theatricality.',
  image: IMAGES.chefPortrait,
};

export const CULINARY_VALUES = [
  {
    number: '01',
    title: 'Fresh Ingredients',
    description:
      'Line-caught Atlantic seafood, Miyazaki A5 beef, and micro-seasonal produce delivered each morning from small heritage farms.',
  },
  {
    number: '02',
    title: 'Craftsmanship',
    description:
      'Classical French technique refined through Japanese precision—hand-rolled pastas, binchotan searing, and tableside finishing.',
  },
  {
    number: '03',
    title: 'Ambience',
    description:
      'Obsidian marble, warm brass chandeliers, velvet seating, and unhurried candlelit hospitality designed for lingering evenings.',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'main-salon',
    title: 'The Obsidian Main Salon',
    subtitle: 'Candlelit Dining Room · 54 Covers',
    caption:
      'Framed by veined black marble walls and custom tiered brass chandeliers, our main dining room balances architectural drama with intimate table acoustics.',
    image: IMAGES.heroInterior,
  },
  {
    id: 'velvet-lounge',
    title: 'The Amber Hearth Lounge',
    subtitle: 'Craft Cocktails & Rare Spirits',
    caption:
      'An enclave of leather, smoked oak, and back-lit crystal shelving where rare vintages and tableside smoked elixirs open or close the evening.',
    image: IMAGES.cocktail,
  },
  {
    id: 'chefs-pass',
    title: 'The Chef’s Pass',
    subtitle: 'Precision Plating & Open Hearth',
    caption:
      'Beneath a warm brass pass lamp, Chef Antoine Dubois and his brigade finish every course by hand moments before it reaches your table.',
    image: IMAGES.chefPortrait,
  },
];

export const OPENING_HOURS = [
  {
    days: 'Monday – Thursday',
    hours: '12:00 PM – 11:00 PM',
    note: 'Lunch Service 12:00 PM – 3:00 PM · Dinner Service 5:30 PM – 11:00 PM',
  },
  {
    days: 'Friday – Sunday',
    hours: '12:00 PM – 12:00 AM',
    note: 'Extended Tasting & Late Lounge Service until Midnight',
  },
];

export const CONTACT_INFO = {
  addressLine1: '742 Madison Avenue, Suite 100',
  addressLine2: 'Upper East Side, New York, NY 10065',
  phone: '+1 (212) 555-0194',
  email: 'concierge@goldendine.com',
  valetNote: 'Complimentary evening valet service directly at the Madison Avenue entrance from 5:30 PM.',
};
