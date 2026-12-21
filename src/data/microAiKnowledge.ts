export interface AiKnowledgeEntry {
  id: string;
  question: string;
  keywords: string[];
  answer: string;
  establishedFacts: string[];
  uncertaintyNote: string;
  references: { title: string; url: string }[];
}

export const MICRO_AI_ENTRIES: AiKnowledgeEntry[] = [
  {
    id: 'nutrient-competition',
    question: 'Why do microorganisms compete for nutrients?',
    keywords: ['compete', 'competition', 'nutrient', 'resource', 'exclusion', 'limiting', 'phosphorus', 'nitrogen'],
    answer:
      'In natural ecosystems, essential macronutrients (nitrogen, phosphorus, bioavailable carbon) and micronutrients (such as iron) are frequently scarce relative to microbial reproductive potential. Because microbes can divide rapidly when resources are available, overlapping metabolic demands inevitably create exploitative competition (consuming the shared pool faster) and interference competition (secreting antimicrobials or siderophores to restrict rivals).',
    establishedFacts: [
      'Gause’s competitive exclusion principle describes how two species competing for the exact same limiting resource rarely coexist stably in a uniform, well-mixed habitat.',
      'Spatial heterogeneity (like soil pores) and fluctuating environmental conditions (temperature, pH, light) allow many competing species to coexist by partitioning niches.',
    ],
    uncertaintyNote:
      'Exact competitive outcomes in complex wild microbiomes remain difficult to predict quantitatively because priority effects, phage lysis, and uncharacterized metabolic cross-feeding alter community trajectories.',
    references: [
      {
        title: 'PubMed: Microbial Competition & Competitive Exclusion',
        url: 'https://pubmed.ncbi.nlm.nih.gov/?term=microbial+competition+limiting+resource+coexistence',
      },
    ],
  },
  {
    id: 'nutrient-cycling',
    question: 'What is the role of bacteria in nutrient cycling?',
    keywords: ['cycling', 'cycle', 'bacteria', 'carbon', 'nitrogen', 'decomposition', 'mineralization', 'fixation'],
    answer:
      'Bacteria drive core chemical transformations across carbon, nitrogen, phosphorus, and sulfur cycles. Heterotrophic decomposers mineralize dead organic matter back into inorganic ions; diazotrophs (such as Rhizobium and Azotobacter) fix atmospheric N₂ into bioavailable ammonium; and nitrifiers oxidize ammonia toward nitrate—linking biological life with Earth’s geochemical reservoirs.',
    establishedFacts: [
      'Only prokaryotes (bacteria and archaea) encode the nitrogenase enzyme system for biological N₂ fixation—with rare evolutionary exceptions like the newly discovered algal nitroplast organelle (Coale et al., 2024).',
      'Without microbial decomposition, carbon and essential minerals would remain locked in dead biomass.',
    ],
    uncertaintyNote:
      'How global warming and drought shift microbial carbon-use efficiency (respiration vs. soil storage vs. volatile emissions) is an active frontier of environmental microbiology research.',
    references: [
      {
        title: 'Nature Microbiology (2023): Drought Re-Routes Soil Microbial Carbon',
        url: 'https://pubmed.ncbi.nlm.nih.gov/37524975/',
      },
      {
        title: 'Science (2024): Nitrogen-Fixing Organelle in a Marine Alga',
        url: 'https://pubmed.ncbi.nlm.nih.gov/38603509/',
      },
    ],
  },
  {
    id: 'diversity-stability',
    question: 'How does microbial diversity influence ecosystem stability?',
    keywords: ['diversity', 'stability', 'resilience', 'redundancy', 'ecosystem', 'health'],
    answer:
      'Higher microbial diversity generally enhances ecosystem resilience through functional redundancy: if a disturbance (such as a temperature spike, drought, or pH shift) suppresses one bacterial lineage, other genetically distinct taxa carrying overlapping metabolic pathways can sustain essential functions like nutrient mineralization or nitrogen cycling.',
    establishedFacts: [
      'Diverse communities often show a "portfolio effect," buffering overall ecosystem flux against individual species fluctuations.',
      'Loss of keystone functional guilds (e.g., nitrifiers or mycorrhizal fungi) can destabilize ecosystem processes even if total cell counts remain high.',
    ],
    uncertaintyNote:
      'The relationship between species richness and stability is not universally linear; some simplified environments (such as classic sourdough starters) remain remarkably stable over years with only a handful of dominant species.',
    references: [
      {
        title: 'PubMed: Microbial Diversity and Functional Redundancy',
        url: 'https://pubmed.ncbi.nlm.nih.gov/?term=microbial+diversity+functional+redundancy+stability',
      },
      {
        title: 'eLife (2021): Sourdough Starter Microbiome Stability',
        url: 'https://pubmed.ncbi.nlm.nih.gov/33496265/',
      },
    ],
  },
  {
    id: 'mutualism-vs-commensalism',
    question: 'What is the difference between mutualism and commensalism?',
    keywords: ['mutualism', 'commensalism', 'difference', 'symbiosis', 'benefit', 'neutral', 'relationship'],
    answer:
      'In mutualism (+ / +), both interacting partners gain a measurable fitness advantage—for example, Rhizobium supplying fixed ammonium to legumes in exchange for photosynthetic sugars. In commensalism (+ / 0), one organism benefits while the other experiences negligible direct benefit or harm, such as Acetobacter aceti oxidizing ethanol excreted by fermenting yeast during early succession.',
    establishedFacts: [
      'Ecological interaction categories describe net outcomes under a specific environmental context rather than fixed labels.',
      'A relationship can shift dynamically along the mutualism–commensalism–parasitism continuum as nutrients or waste metabolites change.',
    ],
    uncertaintyNote:
      'True strict commensalism (+ / 0) is often challenging to prove definitively in wild ecosystems because subtle indirect chemical or pH effects frequently appear over longer timescales.',
    references: [
      {
        title: 'PubMed: Microbial Symbiosis Continuum',
        url: 'https://pubmed.ncbi.nlm.nih.gov/?term=microbial+mutualism+commensalism+continuum',
      },
    ],
  },
  {
    id: 'oxygen-availability',
    question: 'How does oxygen availability affect microbial communities?',
    keywords: ['oxygen', 'aerobic', 'anaerobic', 'hypoxia', 'redox', 'respiration', 'fermentation', 'o2'],
    answer:
      'Oxygen is a master ecological variable because it offers one of the highest energy yields as a terminal electron acceptor in aerobic respiration. High dissolved O₂ favors strict aerobes (like Pseudomonas putida and ciliate grazers such as Paramecium). When O₂ drops (hypoxia or anoxia), communities shift sharply toward facultative anaerobes, fermenters (yeasts, LAB), and strictly anaerobic specialists such as methanogenic archaea.',
    establishedFacts: [
      'Aerobic respiration generates far more ATP per molecule of glucose than substrate-level fermentation.',
      'Oxygen-sensitive enzymes like nitrogenase and methanogenic cofactors require microaerobic or strictly anoxic niches to function.',
    ],
    uncertaintyNote:
      'In MicroVerse’s Scenario Studio, oxygen coupling is simplified to an illustrative educational ODE model; real aquatic water columns also experience vertical stratification, sediment fluxes, and diurnal light/dark oxygen swings.',
    references: [
      {
        title: 'PubMed: Oxygen Gradients Shaping Microbial Communities',
        url: 'https://pubmed.ncbi.nlm.nih.gov/?term=dissolved+oxygen+freshwater+microbial+community',
      },
    ],
  },
];

export function answerMicroAiQuestion(query: string): AiKnowledgeEntry | null {
  const normalized = query.toLowerCase().trim();
  if (!normalized) return null;

  let best: { entry: AiKnowledgeEntry; score: number } | null = null;
  for (const entry of MICRO_AI_ENTRIES) {
    let score = 0;
    if (entry.question.toLowerCase() === normalized) score += 10;
    for (const kw of entry.keywords) {
      if (normalized.includes(kw)) score += 2;
    }
    if (score > 0 && (!best || score > best.score)) {
      best = { entry, score };
    }
  }
  return best ? best.entry : null;
}
