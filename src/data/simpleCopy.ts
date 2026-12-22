/**
 * Plain-English ("Simple Mode") summaries layered cleanly over MicroVerse's
 * verified scientific records. When users flip the Deep Dive toggle, the full
 * scientific terminology, taxonomy, mechanisms, and citations appear.
 */

export interface SimpleOrganismCopy {
  nickname: string;
  superpower: string;
  simpleRole: string;
  whereItLives: string;
  howItEats: string;
  simpleFacts: string[];
}

export const SIMPLE_ORGANISMS: Record<string, SimpleOrganismCopy> = {
  'chlamydomonas-reinhardtii': {
    nickname: 'Sunlight Swimmer',
    superpower: 'Swims toward light and makes oxygen.',
    simpleRole: 'A tiny green cell that feeds pond life using sunlight.',
    whereItLives: 'Sunlit ponds, puddles, and damp soil.',
    howItEats: 'Sunlight, water, and carbon dioxide.',
    simpleFacts: [
      'Has a tiny light-sensing spot so it knows which way is up.',
      'Waves two tiny tails like arms to swim.',
      'Pumps out extra water so it does not burst.',
    ],
  },
  'synechocystis-pcc6803': {
    nickname: 'Ancient Solar Sphere',
    superpower: 'Turns sunlight into fresh oxygen.',
    simpleRole: 'A round blue-green bacterium that helps oxygenate lakes.',
    whereItLives: 'Near the bright top layer of lakes and ponds.',
    howItEats: 'Mostly sunlight (can sip sugar when it gets dark).',
    simpleFacts: [
      'Part of the microbe family that gave Earth its oxygen.',
      'One of the first solar-powered microbes ever mapped.',
      'Tiny enough that thousands fit on a pinhead.',
    ],
  },
  'paramecium-caudatum': {
    nickname: 'Pond Vacuum',
    superpower: 'Sweeps up bacteria with thousands of hairs.',
    simpleRole: 'A fast swimmer that keeps bacteria numbers in balance.',
    whereItLives: 'Calm ponds full of leaves and tiny bacteria.',
    howItEats: 'Hunts and swallows bacteria into food bubbles.',
    simpleFacts: [
      'Shaped like a tiny slipper covered in moving hairs.',
      'Backs up and turns away when it bumps into something.',
      'Releases nutrients that help algae grow back.',
    ],
  },
  'pseudomonas-putida': {
    nickname: 'Nature’s Cleanup Crew',
    superpower: 'Breaks down leftovers and tough chemicals.',
    simpleRole: 'A helpful rod-shaped recycler in water and soil.',
    whereItLives: 'Streams, lake beds, and right next to plant roots.',
    howItEats: 'Dead organic bits, plant sugars, and waste molecules.',
    simpleFacts: [
      'Swims with a small bunch of spinning whip tails.',
      'Lives peacefully around roots and helps clean water.',
      'Builds sticky teamwork layers called biofilms.',
    ],
  },
  'achlya-water-mold': {
    nickname: 'Leaf Shredder',
    superpower: 'Digests fallen leaves underwater.',
    simpleRole: 'A web-forming water mold that breaks down big debris.',
    whereItLives: 'Sticks and fallen leaves in streams and ponds.',
    howItEats: 'Releases digestive juices outside its threads.',
    simpleFacts: [
      'Looks like a fungus, but belongs to a different family.',
      'Turns tough leaves into bite-sized food for bacteria.',
      'Sends out swimming spores to find new leaves.',
    ],
  },
  'bdellovibrio-bacteriovorus': {
    nickname: 'Micro Bullet',
    superpower: 'Hunts other bacteria at extreme speed.',
    simpleRole: 'A tiny predator that keeps any one bacterium from taking over.',
    whereItLives: 'Rivers, damp soil, and slimy rock films.',
    howItEats: 'Slips inside bigger bacteria to feed and divide.',
    simpleFacts: [
      'Swims over 100 body lengths every second.',
      'Spills leftovers after feeding that help other microbes.',
      'Helps keep microbial communities balanced.',
    ],
  },
  'microcystis-aeruginosa': {
    nickname: 'Floating Bloom Maker',
    superpower: 'Inflates air pockets to float to the sunny top.',
    simpleRole: 'Forms surface blooms when water gets too warm and rich.',
    whereItLives: 'Warm, still ponds packed with excess nutrients.',
    howItEats: 'Sunlight and dissolved nutrients.',
    simpleFacts: [
      'Can shade out smaller green algae underneath it.',
      'When big blooms die, cleanup bacteria use up oxygen.',
      'A key sign scientists watch to check lake health.',
    ],
  },
  'streptomyces-coelicolor': {
    nickname: 'Rain-Scent Builder',
    superpower: 'Makes the earthy smell after rain and natural antibiotics.',
    simpleRole: 'A thread-like soil microbe that breaks down tough scraps.',
    whereItLives: 'Airy forest and garden soil.',
    howItEats: 'Tough plant fibers and dead fungal walls.',
    simpleFacts: [
      'Creates geosmin — the classic fresh-soil rain scent.',
      'This family gave medicine many important antibiotics.',
      'Grows like tiny branching threads and makes spores.',
    ],
  },
  'rhizobium-leguminosarum': {
    nickname: 'Nitrogen Partner',
    superpower: 'Turns air into plant fertilizer inside roots.',
    simpleRole: 'Teams up with peas and clover to share nitrogen.',
    whereItLives: 'Cozy round bumps on legume plant roots.',
    howItEats: 'Sugars gifted by its host plant.',
    simpleFacts: [
      'Plants send chemical invites to call it home.',
      'Needs a low-oxygen room inside roots to work.',
      'Reduces the need for synthetic farm fertilizers.',
    ],
  },
  'rhizophagus-irregularis': {
    nickname: 'Underground Courier',
    superpower: 'Extends plant roots with super-fine threads.',
    simpleRole: 'Trades water and phosphorus for plant sugar.',
    whereItLives: 'Woven around the roots of most land plants.',
    howItEats: 'Sugars and fats shared by living plants.',
    simpleFacts: [
      'Reaches tiny soil gaps that thick roots miss.',
      'Has teamed up with land plants for over 400 million years.',
      'Helps glue soil crumbs together so water stays put.',
    ],
  },
  'azotobacter-vinelandii': {
    nickname: 'Solo Nitrogen Maker',
    superpower: 'Makes plant fertilizer without needing a root home.',
    simpleRole: 'A free-living soil helper that boosts soil nitrogen.',
    whereItLives: 'Open, neutral soils near plant roots.',
    howItEats: 'Organic leftovers from roots and decomposers.',
    simpleFacts: [
      'Burns oxygen super fast to protect its delicate tools.',
      'Wraps itself in a protective coat when soil dries out.',
      'Can switch to backup metals when molybdenum is low.',
    ],
  },
  'trichoderma-harzianum': {
    nickname: 'Root Bodyguard',
    superpower: 'Recycles dead plants and defends against rival fungi.',
    simpleRole: 'A fast-growing green fungus that protects healthy roots.',
    whereItLives: 'Compost, forest leaf litter, and root surfaces.',
    howItEats: 'Dead plant wood and rival fungi.',
    simpleFacts: [
      'Can wrap around competing fungi and digest their walls.',
      'Turns tough dead leaves back into rich soil food.',
      'Its spores give it a bright emerald-green look.',
    ],
  },
  'saccharomyces-cerevisiae': {
    nickname: 'Bread & Brew Yeast',
    superpower: 'Turns sugar into fizzy gas and alcohol.',
    simpleRole: 'The famous single-celled fungus behind rising bread.',
    whereItLives: 'Sweet fruit skins, flower nectar, and dough.',
    howItEats: 'Simple sugars like glucose.',
    simpleFacts: [
      'Makes the CO₂ bubbles that fluff up bread dough.',
      'First complex cell ever to have its full DNA read.',
      'Acidifies its space, keeping many spoilers away.',
    ],
  },
  'lactiplantibacillus-plantarum': {
    nickname: 'Tangy Acid Maker',
    superpower: 'Turns sugar into gentle acid that keeps food fresh.',
    simpleRole: 'A friendly rod bacterium behind pickled veggies and yogurt.',
    whereItLives: 'Fermenting vegetables, sourdough, and grains.',
    howItEats: 'Plant sugars.',
    simpleFacts: [
      'Drops pH so unwanted spoiling microbes cannot grow.',
      'Gives fermented foods their bright, tangy flavor.',
      'Comfortable with or without oxygen around.',
    ],
  },
  'fructilactobacillus-sanfranciscensis': {
    nickname: 'Sourdough Partner',
    superpower: 'Splits big sugars and shares the leftovers with yeast.',
    simpleRole: 'The key bacterium behind classic tangy sourdough starters.',
    whereItLives: 'Traditional flour-and-water sourdough starters.',
    howItEats: 'Maltose sugar found in flour.',
    simpleFacts: [
      'Drops free glucose back into the dough for yeast friends.',
      'Helps starters stay balanced for years or decades.',
      'Makes both gentle lactic acid and crisp acetic acid.',
    ],
  },
  'acetobacter-aceti': {
    nickname: 'Vinegar Brewer',
    superpower: 'Turns yeast’s alcohol into tangy vinegar.',
    simpleRole: 'Takes over the second step in airy fermentations.',
    whereItLives: 'Airy tops of fruit ferments and vinegar jars.',
    howItEats: 'Alcohol made earlier by yeast, plus oxygen.',
    simpleFacts: [
      'Only grows right at the surface where air touches liquid.',
      'Loves sour places too acidic for most bacteria.',
      'Shows how one microbe’s waste becomes another’s meal.',
    ],
  },
  'methanobrevibacter-smithii': {
    nickname: 'Hydrogen Cleaner',
    superpower: 'Clears leftover hydrogen gas so others can keep working.',
    simpleRole: 'An oxygen-shy archaeon that makes methane in dark places.',
    whereItLives: 'Zero-oxygen habitats like deep mud and guts.',
    howItEats: 'Hydrogen gas and carbon dioxide.',
    simpleFacts: [
      'Not a bacterium — it belongs to a separate branch of life.',
      'Builds its cell wall from unique heat-tough materials.',
      'Keeps hydrogen from piling up and stalling fermentation.',
    ],
  },
  'nitrosopumilus-maritimus': {
    nickname: 'Tiny Nitrogen Starter',
    superpower: 'Runs on tiny amounts of ammonia most microbes miss.',
    simpleRole: 'Starts the nitrogen-recycling chain in clean water and soil.',
    whereItLives: 'Low-nutrient waters and diverse soils.',
    howItEats: 'Ammonia and carbon dioxide.',
    simpleFacts: [
      'One of the smallest free-living cells known to science.',
      'Wears a patterned protein suit around its body.',
      'Can keep working even when oxygen runs very low.',
    ],
  },
  'escherichia-phage-t4': {
    nickname: 'Bacterial Virus',
    superpower: 'Looks like a tiny moon lander and recycles bacteria.',
    simpleRole: 'Infects specific bacteria and releases their nutrients.',
    whereItLives: 'Anywhere its host bacteria live.',
    howItEats: 'Needs a living host cell to make copies.',
    simpleFacts: [
      'Viruses are not alive on their own — they borrow cell tools.',
      'Helps prevent any single bacterium from crowding out water.',
      'Helped scientists decode how DNA spells proteins.',
    ],
  },
  'tobacco-mosaic-virus': {
    nickname: 'Crystal Rod Virus',
    superpower: 'Snaps itself together like a tiny spiral tube.',
    simpleRole: 'The very first virus ever discovered by science.',
    whereItLives: 'Plant leaves and dried plant bits in soil.',
    howItEats: 'Uses plant cell machinery to copy its RNA.',
    simpleFacts: [
      'Discovered in the 1890s, starting the field of virology.',
      'Built from over 2,000 matching protein bricks.',
      'Stays intact in dry soil for a surprisingly long time.',
    ],
  },
};

export interface SimpleEcosystemCopy {
  label: string;
  shortHook: string;
  simpleOverview: string;
  simpleStory: string[];
  simpleSignificance: string;
}

export const SIMPLE_ECOSYSTEMS: Record<string, SimpleEcosystemCopy> = {
  freshwater: {
    label: 'Freshwater Pond',
    shortHook: 'Sunlight powers algae. Bacteria clean up. Predators keep balance.',
    simpleOverview:
      'In a sunny pond or lake, tiny green algae act like underwater plants. Bacteria recycle leftovers, swimmers like Paramecium eat bacteria, and viruses keep populations in check.',
    simpleStory: [
      'Sunlight hits green algae and cyanobacteria, making food and oxygen.',
      'Fallen leaves and algae leftovers feed helpful cleanup bacteria and water molds.',
      'Slipper-shaped ciliates graze bacteria and pass energy up the food web.',
      'Viruses burst busy cells, returning nutrients right back to the water.',
    ],
    simpleSignificance: 'Keeps lakes clear, oxygenated, and full of life.',
  },
  soil: {
    label: 'Living Soil',
    shortHook: 'Threads, roots, and bacteria turn dead leaves into plant food.',
    simpleOverview:
      'One spoonful of healthy soil holds billions of microbes. Fungi weave underground highways, bacteria unlock nutrients from air, and decomposers turn old leaves into rich earth.',
    simpleStory: [
      'Plants leak sweet sugars from their roots to attract helpful neighbors.',
      'Fungi and thread-like actinomycetes shred tough leaves and wood.',
      'Nitrogen-fixing bacteria grab nitrogen from the air to feed plants.',
      'Underground fungal threads carry water and minerals straight to roots.',
    ],
    simpleSignificance: 'Grows our food, stores carbon, and holds rainwater like a sponge.',
  },
  fermentation: {
    label: 'Fermentation Jar',
    shortHook: 'Yeasts and friendly bacteria transform sugars step by step.',
    simpleOverview:
      'Inside sourdough, yogurt, or vinegar, microbes work in relay teams. One eats sugar and makes acid or alcohol; the next steps in to add flavor and keep spoilers out.',
    simpleStory: [
      'Yeasts feast on simple sugars, releasing fizzy CO₂ bubbles and alcohol.',
      'Lactic acid bacteria make gentle acids that drop pH and protect the food.',
      'Near the airy surface, vinegar bacteria turn alcohol into crisp acetic acid.',
      'In zero-oxygen spaces, archaea clear away leftover hydrogen gas.',
    ],
    simpleSignificance: 'Powers everyday foods and eco-friendly biotechnology.',
  },
};

export interface SimpleRelationshipCopy {
  simpleTitle: string;
  simpleSummary: string;
  simpleOutcome: string;
  simpleShift: string;
}

export const SIMPLE_RELATIONSHIPS: Record<string, SimpleRelationshipCopy> = {
  mutualism: {
    simpleTitle: 'Both Win',
    simpleSummary: 'Two partners trade things the other cannot easily get alone.',
    simpleOutcome: 'Bacteria share fertilizer · Plant roots share sugar',
    simpleShift: 'If soil already has tons of fertilizer, plants stop feeding the bacteria.',
  },
  commensalism: {
    simpleTitle: 'One Wins, One Unbothered',
    simpleSummary: 'One microbe eats leftovers that the other simply discards.',
    simpleOutcome: 'Yeast makes alcohol · Vinegar bacteria drink it',
    simpleShift: 'If too much sour acid builds up, it can eventually slow down the yeast.',
  },
  competition: {
    simpleTitle: 'Both Struggle',
    simpleSummary: 'Two microbes chase the exact same food or sunlight.',
    simpleOutcome: 'Both share less food and block each other’s light',
    simpleShift: 'Cooler, stirred water helps green algae win back sunlight.',
  },
  predation: {
    simpleTitle: 'Hunter & Prey',
    simpleSummary: 'One microbe actively eats another, keeping numbers balanced.',
    simpleOutcome: 'Swimmers get a meal · Bacteria stay in check',
    simpleShift: 'When oxygen runs low, swimmers fade and bacteria multiply fast.',
  },
  parasitism: {
    simpleTitle: 'Host Takeover',
    simpleSummary: 'A virus borrows a host cell to make copies, bursting it open.',
    simpleOutcome: 'More viruses made · Nutrients spill back into water',
    simpleShift: 'When host cells get rare, the virus fades away naturally.',
  },
  syntrophy: {
    simpleTitle: 'Team Chemistry',
    simpleSummary: 'One microbe removes toxic waste so its partner can keep eating.',
    simpleOutcome: 'Bacteria pass hydrogen · Archaea clear it away',
    simpleShift: 'If oxygen sneaks in, the hydrogen cleaner shuts down right away.',
  },
};

export const SIMPLE_GROWTH_PHASES: Record<string, { headline: string; oneLiner: string }> = {
  Lag: {
    headline: 'Warm-Up',
    oneLiner: 'Cells wake up, sense food, and build the tools to divide.',
  },
  Log: {
    headline: 'Fast Growth',
    oneLiner: 'Food is everywhere — cells double rapidly again and again.',
  },
  Stationary: {
    headline: 'Full House',
    oneLiner: 'Food runs tight. New cells equal dying cells.',
  },
  Decline: {
    headline: 'Slowdown',
    oneLiner: 'Food is gone and waste piles up. Numbers drop.',
  },
};

export const SIMPLE_RESEARCH: Record<string, { shortTitle: string; plainSummary: string; whyItMatters: string }> = {
  'nitroplast-2024': {
    shortTitle: 'An Alga Absorbed a Fertilizer Bacterium',
    plainSummary:
      'Scientists found a marine alga that fused with a nitrogen-fixing bacterium so tightly it became a built-in cell part.',
    whyItMatters: 'Shows how teamwork can turn into brand-new cell organs over time.',
  },
  'soil-drought-voc-2023': {
    shortTitle: 'Drought Changes What Soil Microbes Breathe Out',
    plainSummary:
      'During dry spells, soil microbes did not just slow down — they switched pathways and released different scented gases.',
    whyItMatters: 'Helps scientists predict how dry weather affects Earth’s carbon.',
  },
  'terrestrial-long-read-2025': {
    shortTitle: 'Reading Thousands of Hidden Soil Genomes',
    plainSummary:
      'New long-read DNA tools unlocked complete blueprints for soil microbes that refuse to grow in lab dishes.',
    whyItMatters: 'Lets us study the “invisible majority” right inside natural soil.',
  },
  'lokiarchaeum-actin-2023': {
    shortTitle: 'Ancient Microbes with Complex Skeletons',
    plainSummary:
      'High-power imaging spotted internal scaffolding inside an archaeon that looks like the skeleton inside human cells.',
    whyItMatters: 'Gives a direct clue to how complex life first evolved.',
  },
  'thiomargarita-magnifica-2022': {
    shortTitle: 'A Giant Bacterium You Can Actually See',
    plainSummary:
      'Found in mangrove swamps, this centimeter-long bacterium packs its DNA into tiny inner pouches.',
    whyItMatters: 'Breaks the old rule that all bacteria are invisible and super simple.',
  },
  'sourdough-microbiome-2021': {
    shortTitle: 'Sourdough Starters Reveal Ecology Rules',
    plainSummary:
      'Studying 500 starters showed how yeast and tangy bacteria consistently pair up around the world.',
    whyItMatters: 'Turns everyday baking into a simple window on how ecosystems form.',
  },
};

export const SIMPLE_AI_ANSWERS: Record<string, string> = {
  'nutrient-competition':
    'Microbes multiply fast, so food runs out quickly. When two species want the same food or light, the faster eater or better blocker wins out — unless the habitat has different nooks where both can hide.',
  'nutrient-cycling':
    'Bacteria are Earth’s ultimate recyclers. They break down dead leaves, grab nitrogen from the air to help plants grow, and turn trapped minerals back into usable food.',
  'diversity-stability':
    'Think of a team with many skills. If heat or dry weather knocks out one microbe, other species with similar jobs can step in and keep the whole ecosystem running.',
  'mutualism-vs-commensalism':
    'In mutualism, both partners help each other out (like root bacteria trading fertilizer for plant sugar). In commensalism, one benefits from leftovers while the other is mostly unaffected.',
  'oxygen-availability':
    'Oxygen acts like high-octane fuel. With lots of oxygen, active grazers and fast decomposers thrive. Without oxygen, fermenters and methane-making archaea take over.',
};
