export type EcosystemId = 'freshwater' | 'soil' | 'fermentation';

export interface EcosystemAbiotic {
  label: string;
  value: string;
  role: string;
}

export interface EcosystemConcept {
  title: string;
  summary: string;
}

export interface EcosystemProfile {
  id: EcosystemId;
  name: string;
  subtitle: string;
  tagline: string;
  accentColor: string;
  secondaryColor: string;
  overview: string;
  environmentalContext: string;
  ambientConditions: {
    tempRange: string;
    phRange: string;
    oxygenProfile: string;
    primaryEnergy: string;
  };
  organismIds: string[];
  abioticComponents: EcosystemAbiotic[];
  nutrientCycles: {
    title: string;
    steps: string[];
  }[];
  keyConcepts: EcosystemConcept[];
  ecologicalSignificance: string;
  references: {
    title: string;
    source: string;
    url: string;
  }[];
}

export const ECOSYSTEMS: EcosystemProfile[] = [
  {
    id: 'freshwater',
    name: 'Freshwater Ecosystem',
    subtitle: 'Pelagic & Littoral Microbial Food Web',
    tagline: 'Sunlight, dissolved nutrients, and the aquatic microbial loop.',
    accentColor: '#65DFBD',
    secondaryColor: '#5BA8B5',
    overview:
      'Freshwater lakes, ponds, and slow streams sustain tightly coupled microbial communities spanning sunlit phototrophs, heterotrophic decomposers, filamentous detritivores, bacterivorous ciliates, predatory bacteria, ammonia-oxidizing archaea, and lytic bacteriophages.',
    environmentalContext:
      'Solar irradiance penetrates the photic zone to drive oxygenic photosynthesis. Dissolved organic matter (DOM) released by primary producers and decaying leaves fuels heterotrophic bacteria, which are in turn regulated by grazing protozoa, predation, and viral lysis.',
    ambientConditions: {
      tempRange: '12–28 °C (seasonal)',
      phRange: '6.5–8.2',
      oxygenProfile: 'High at surface; lower near sediment',
      primaryEnergy: 'Solar irradiance + dissolved organic matter',
    },
    organismIds: [
      'chlamydomonas-reinhardtii',
      'synechocystis-pcc6803',
      'microcystis-aeruginosa',
      'pseudomonas-putida',
      'paramecium-caudatum',
      'achlya-water-mold',
      'bdellovibrio-bacteriovorus',
      'nitrosopumilus-maritimus',
      'escherichia-phage-t4',
    ],
    abioticComponents: [
      {
        label: 'Dissolved Nutrients (N & P)',
        value: 'Limiting Factor',
        role: 'Nitrate, ammonium, and orthophosphate govern primary producer growth and bloom risk.',
      },
      {
        label: 'Dissolved Oxygen (DO)',
        value: 'Vertical Gradient',
        role: 'Replenished by photosynthesis and gas exchange; consumed by aerobic respiration and decay.',
      },
      {
        label: 'Organic Detritus (DOM/POM)',
        value: 'Carbon Pool',
        role: 'Algal exudates and decaying plant matter fuel heterotrophic bacteria and water molds.',
      },
      {
        label: 'Water Temperature & Light',
        value: 'Physical Drivers',
        role: 'Control enzymatic kinetics, stratification, buoyancy, and algal photosynthetic rates.',
      },
    ],
    nutrientCycles: [
      {
        title: 'Aquatic Carbon & Microbial Loop',
        steps: [
          'Microalgae & cyanobacteria fix CO₂ into biomass and release dissolved organic exudates.',
          'Heterotrophic bacteria (e.g., Pseudomonas) and oomycetes (Achlya) mineralize organic matter.',
          'Ciliates (Paramecium) graze bacteria, transferring carbon to higher trophic levels.',
          'Viral lysis (T4-like phages) shunts cell contents back into the dissolved carbon pool.',
        ],
      },
      {
        title: 'Oxygen & Nitrogen Coupling',
        steps: [
          'Daytime photosynthesis generates dissolved O₂ consumed by aerobic heterotrophs.',
          'Ammonia-oxidizing archaea initiate nitrification (NH₃ → NO₂⁻) even at low ammonium levels.',
          'Excess N/P + high temperature can favor buoyant cyanobacteria, disrupting O₂ balance during bloom decay.',
        ],
      },
    ],
    keyConcepts: [
      {
        title: 'The Microbial Loop',
        summary:
          'Concept describing how dissolved organic carbon is recaptured by heterotrophic bacteria and passed through protozoa instead of being lost from the food web.',
      },
      {
        title: 'Eutrophication',
        summary:
          'Excess nitrogen and phosphorus loading accelerates phototrophic blooms; subsequent microbial decomposition of dead biomass depletes dissolved oxygen (hypoxia).',
      },
      {
        title: 'Viral Shunt',
        summary:
          'Lytic bacteriophages lyse host cells and divert particulate biomass back into dissolved organic matter, accelerating local nutrient recycling.',
      },
    ],
    ecologicalSignificance:
      'Freshwater microbial ecosystems purify water through organic matter turnover, sustain aquatic food webs, oxygenate surface layers, and regulate greenhouse gas fluxes between inland waters and the atmosphere.',
    references: [
      {
        title: 'The Microbial Loop in Aquatic Ecology (Azam et al., concept overview)',
        source: 'PubMed',
        url: 'https://pubmed.ncbi.nlm.nih.gov/?term=Azam+microbial+loop+aquatic+food+web',
      },
      {
        title: 'NCBI Taxonomy Portal',
        source: 'NCBI',
        url: 'https://www.ncbi.nlm.nih.gov/taxonomy',
      },
    ],
  },
  {
    id: 'soil',
    name: 'Soil Ecosystem',
    subtitle: 'Rhizosphere & Organic Decomposition Matrix',
    tagline: 'Hidden architecture of terrestrial fertility and nutrient cycling.',
    accentColor: '#A98AE8',
    secondaryColor: '#65DFBD',
    overview:
      'A single gram of fertile soil can harbor billions of microbial cells and meters of fungal hyphae. Soil bacteria, filamentous actinomycetes, mycorrhizal fungi, saprotrophic fungi, and nitrogen fixers construct micro-aggregates that store water, lock in carbon, and nourish terrestrial plants.',
    environmentalContext:
      'Unlike mixed aquatic columns, soil is a spatially heterogeneous labyrinth of solid minerals, decaying organic matter, water films, and air-filled pores. Oxygen and moisture fluctuate sharply across millimeter distances, allowing diverse metabolic niches to coexist.',
    ambientConditions: {
      tempRange: '8–30 °C (buffered with depth)',
      phRange: '5.5–7.8',
      oxygenProfile: 'Steep micro-gradients across aggregates',
      primaryEnergy: 'Plant root exudates + lignocellulosic litter',
    },
    organismIds: [
      'streptomyces-coelicolor',
      'rhizobium-leguminosarum',
      'rhizophagus-irregularis',
      'azotobacter-vinelandii',
      'trichoderma-harzianum',
      'pseudomonas-putida',
      'bdellovibrio-bacteriovorus',
      'nitrosopumilus-maritimus',
      'tobacco-mosaic-virus',
    ],
    abioticComponents: [
      {
        label: 'Soil Organic Matter (Humus)',
        value: 'Carbon & Water Sponge',
        role: 'Slowly decaying plant/microbial polymers retain moisture and serve as long-term nutrient reservoirs.',
      },
      {
        label: 'Mineral Matrix & Pores',
        value: 'Spatial Architecture',
        role: 'Clay, silt, and sand pores separate competing species and control O₂ diffusion.',
      },
      {
        label: 'Root Exudates',
        value: 'Rhizosphere Fuel',
        role: 'Plants secrete sugars, organic acids, and flavonoids that selectively recruit beneficial microbes.',
      },
      {
        label: 'Bioavailable N & P',
        value: 'Fertility Drivers',
        role: 'Mobilized through nitrogen fixation (Rhizobium, Azotobacter) and mycorrhizal foraging.',
      },
    ],
    nutrientCycles: [
      {
        title: 'Terrestrial Carbon & Decomposition',
        steps: [
          'Plant litter (cellulose, lignin, chitin) enters the topsoil horizon.',
          'Saprotrophic fungi (Trichoderma) and actinomycetes (Streptomyces) secrete extracellular enzymes.',
          'Bacteria (Pseudomonas) metabolize soluble monomers; stabilized residues accumulate as soil humus.',
        ],
      },
      {
        title: 'Nitrogen & Phosphorus Mobilization',
        steps: [
          'Symbiotic Rhizobium and free-living Azotobacter convert atmospheric N₂ to bioavailable NH₃.',
          'Ammonia-oxidizing archaea convert NH₃ toward nitrate pathways.',
          'Arbuscular mycorrhizal fungi (Rhizophagus) extend hyphal networks to transport phosphate directly to roots.',
        ],
      },
    ],
    keyConcepts: [
      {
        title: 'The Rhizosphere',
        summary:
          'The narrow zone of soil directly influenced by root secretions and associated microbial activity—often orders of magnitude richer in biomass than bulk soil.',
      },
      {
        title: 'Decomposition & Humification',
        summary:
          'Sequential enzymatic breakdown of complex biopolymers (cellulose, chitin, lignin) into inorganic nutrients and stabilized soil organic carbon.',
      },
      {
        title: 'Bioactive Secondary Metabolism',
        summary:
          'Dense competition inside soil micro-niches selects for antibiotics, siderophores, and volatile compounds produced notably by actinomycetes and soil fungi.',
      },
    ],
    ecologicalSignificance:
      'Healthy soil microbiomes sustain global food production, sequester terrestrial carbon, suppress opportunistic plant pathogens, and preserve soil structure against erosion and drought.',
    references: [
      {
        title: 'Drought Re-Routes Soil Microbial Carbon Metabolism (Nature Microbiology, 2023)',
        source: 'PubMed (PMID: 37524975)',
        url: 'https://pubmed.ncbi.nlm.nih.gov/37524975/',
      },
      {
        title: 'Genome-Resolved Sequencing Expands Terrestrial Microbial Diversity (2025)',
        source: 'PubMed / Nature Microbiology',
        url: 'https://pubmed.ncbi.nlm.nih.gov/?term=10.1038%2Fs41564-025-02062-z',
      },
    ],
  },
  {
    id: 'fermentation',
    name: 'Fermentation Ecosystem',
    subtitle: 'Substrate Conversion & Metabolic Succession',
    tagline: 'How yeasts, lactic acid bacteria, and archaea reshape chemistry.',
    accentColor: '#E9B872',
    secondaryColor: '#65DFBD',
    overview:
      'Fermentation ecosystems represent tightly structured, substrate-driven microbial communities where yeasts, lactic acid bacteria, acetic acid bacteria, and (in strictly anoxic niches) methanogenic archaea transform sugars into organic acids, ethanol, CO₂, and aroma compounds.',
    environmentalContext:
      'Unlike open soils or lakes, fermentation matrices begin rich in accessible carbohydrates. As pioneer microbes ferment sugars, they drop pH, consume oxygen, and release secondary metabolites—driving predictable waves of ecological succession.',
    ambientConditions: {
      tempRange: '18–35 °C (process dependent)',
      phRange: '3.5–6.5 (progressively acidic)',
      oxygenProfile: 'Microaerobic/anoxic interior; aerobic surface',
      primaryEnergy: 'Monosaccharides, disaccharides (maltose/sucrose), ethanol',
    },
    organismIds: [
      'saccharomyces-cerevisiae',
      'lactiplantibacillus-plantarum',
      'fructilactobacillus-sanfranciscensis',
      'acetobacter-aceti',
      'methanobrevibacter-smithii',
    ],
    abioticComponents: [
      {
        label: 'Fermentable Substrates',
        value: 'Maltose / Glucose / Fructose',
        role: 'Primary electron donors fueling glycolytic ATP generation in yeasts and LAB.',
      },
      {
        label: 'pH Trajectory',
        value: 'Acidification Barrier',
        role: 'Organic acids (lactic, acetic) lower pH from ~6.0 to ~3.8–4.5, suppressing non-tolerant competitors.',
      },
      {
        label: 'Redox & Oxygen Availability',
        value: 'Metabolic Switch',
        role: 'Shifts yeasts between respiration and fermentation and restricts Acetobacter to oxygenated interfaces.',
      },
      {
        label: 'End-Product Metabolites',
        value: 'Ethanol / Organic Acids / H₂ / CO₂',
        role: 'Both inhibitory waste for producers and valuable substrates for secondary community members.',
      },
    ],
    nutrientCycles: [
      {
        title: 'Two-Stage Sugar → Ethanol → Acid Cascade',
        steps: [
          'Yeasts (S. cerevisiae) ferment glucose into ethanol and CO₂ under oxygen-limited or high-sugar conditions.',
          'Lactic acid bacteria (L. plantarum) lower pH by converting sugars into lactic and acetic acids.',
          'At oxygenated interfaces, Acetobacter aceti oxidizes ethanol into acetic acid (vinegar-type succession).',
        ],
      },
      {
        title: 'Cross-Feeding & Syntrophic Thermodynamics',
        steps: [
          'In sourdough, F. sanfranciscensis splits maltose and exports excess glucose consumed by maltose-negative yeasts.',
          'In strictly anoxic gut/bioreactor fermentations, methanogenic archaea (M. smithii) pull down H₂ partial pressure so upstream fermentation remains thermodynamically favorable.',
        ],
      },
    ],
    keyConcepts: [
      {
        title: 'Substrate-Level Phosphorylation',
        summary:
          'Fermentation generates ATP directly via glycolysis without requiring an external terminal electron acceptor like oxygen.',
      },
      {
        title: 'Niche Construction via Acidification',
        summary:
          'Lactic and acetic acid bacteria actively engineer the pH of their environment to outcompete spoilage microbes lacking acid-tolerance mechanisms.',
      },
      {
        title: 'Biotechnological Importance',
        summary:
          'Understanding microbial succession enables safer, reproducible food preservation, sustainable bio-based chemicals, and anaerobic digestion systems.',
      },
    ],
    ecologicalSignificance:
      'Fermentation communities underpin millennia of human food preservation and modern industrial biotechnology, while serving as tractable experimental models for microbial ecology, co-evolution, and metabolic cross-feeding.',
    references: [
      {
        title: 'The Diversity and Function of Sourdough Starter Microbiomes (eLife, 2021)',
        source: 'PubMed (PMID: 33496265)',
        url: 'https://pubmed.ncbi.nlm.nih.gov/33496265/',
      },
      {
        title: 'NCBI Taxonomy Portal',
        source: 'NCBI',
        url: 'https://www.ncbi.nlm.nih.gov/taxonomy',
      },
    ],
  },
];

export function getEcosystemById(id: string): EcosystemProfile | undefined {
  return ECOSYSTEMS.find((e) => e.id === id);
}
