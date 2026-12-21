export interface AnatomyPart {
  name: string;
  color: string;
  description: string;
}

export interface OrganismMediaMeta {
  /** Exact Wikimedia Commons filename (spaces allowed, resolved via Special:FilePath) */
  commonsFile: string;
  /** Human-readable description of the real micrograph/image */
  caption: string;
  /** Image type badge */
  imagingType: 'TEM' | 'SEM' | 'Cryo-ET' | 'AFM-IR' | 'Confocal' | 'Optical' | 'Diagram';
  /** Direct Wikimedia Commons file page */
  commonsUrl: string;
  /** True when the photo depicts a closely related representative within the same genus/group */
  isRepresentative?: boolean;
  /** Short anatomical search term used for Wikimedia Commons & Google Images */
  searchQuery: string;
  /** Key structures rendered in the species-specific 3D anatomical viewer */
  anatomyParts: AnatomyPart[];
}

export function getCommonsImageUrl(fileName: string, width = 960): string {
  return `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(
    fileName.replace(/ /g, '_'),
  )}?width=${width}`;
}

export const ORGANISM_MEDIA: Record<string, OrganismMediaMeta> = {
  'chlamydomonas-reinhardtii': {
    commonsFile: 'Chlamydomonas (10000x).jpg',
    caption: 'Transmission electron micrograph (10,000×) of Chlamydomonas showing its cup-shaped chloroplast and internal organelles.',
    imagingType: 'TEM',
    commonsUrl: 'https://commons.wikimedia.org/wiki/File:Chlamydomonas_(10000x).jpg',
    searchQuery: 'Chlamydomonas reinhardtii micrograph TEM',
    anatomyParts: [
      { name: 'Twin Flagella', color: '#65DFBD', description: 'Two anterior whip-like flagella enabling breaststroke swimming and phototaxis.' },
      { name: 'Cup Chloroplast', color: '#2DC98A', description: 'Single massive cup-shaped chloroplast occupying most of the cell volume.' },
      { name: 'Pyrenoid', color: '#E9B872', description: 'Micro-compartment inside the chloroplast concentrating CO₂ around RuBisCO.' },
      { name: 'Eyespot (Stigma)', color: '#E8828A', description: 'Carotenoid-rich orange photoreceptor shield guiding light-seeking movement.' },
      { name: 'Nucleus', color: '#A98AE8', description: 'Central membrane-bound eukaryotic nucleus housing the nuclear genome.' },
      { name: 'Contractile Vacuoles', color: '#5BA8B5', description: 'Anterior osmoregulatory vacuoles expelling excess freshwater.' },
    ],
  },
  'synechocystis-pcc6803': {
    commonsFile: '201606 06 cyanobacteria.png',
    caption: 'Fluorescence / microscopic depiction of Synechocystis sp. PCC 6803 unicellular cyanobacteria.',
    imagingType: 'Optical',
    commonsUrl: 'https://commons.wikimedia.org/wiki/File:201606_06_cyanobacteria.png',
    searchQuery: 'Synechocystis PCC 6803 micrograph',
    anatomyParts: [
      { name: 'Outer Membrane & Wall', color: '#5BA8B5', description: 'Gram-negative outer membrane with peptidoglycan layer.' },
      { name: 'Thylakoid Sheets', color: '#65DFBD', description: 'Concentric internal photosynthetic membranes studded with phycobilisomes.' },
      { name: 'Carboxysomes', color: '#E9B872', description: 'Icosahedral protein micro-compartments housing RuBisCO for carbon fixation.' },
      { name: 'Nucleoid Region', color: '#A98AE8', description: 'Central prokaryotic DNA region (often multi-copy polyploid).' },
    ],
  },
  'paramecium-caudatum': {
    commonsFile: 'Paramecium caudatum.jpg',
    caption: 'Optical micrograph of Paramecium caudatum highlighting its elongated slipper-shaped body and internal vacuoles.',
    imagingType: 'Optical',
    commonsUrl: 'https://commons.wikimedia.org/wiki/File:Paramecium_caudatum.jpg',
    searchQuery: 'Paramecium caudatum microscope',
    anatomyParts: [
      { name: 'Motile Cilia', color: '#A98AE8', description: 'Thousands of coordinated surface cilia driving propulsion and feeding currents.' },
      { name: 'Oral Groove', color: '#5BA8B5', description: 'Cilia-lined depression funneling bacteria into the cytostome.' },
      { name: 'Macronucleus', color: '#E9B872', description: 'Large kidney-shaped nucleus regulating vegetative cell metabolism.' },
      { name: 'Micronucleus', color: '#65DFBD', description: 'Small compact diploid nucleus nestled next to the macronucleus.' },
      { name: 'Contractile Vacuoles', color: '#65DFBD', description: 'Radiating star-shaped vacuoles pumping out excess osmotic water.' },
      { name: 'Food Vacuoles', color: '#E8828A', description: 'Membrane-bound digestive vesicles carrying engulfed bacteria.' },
    ],
  },
  'pseudomonas-putida': {
    commonsFile: 'Pseudomonas putida NRRL B-21.jpg',
    caption: 'Reference image of Pseudomonas putida (NRRL B-21). Use the live Wikimedia Commons search below to explore additional SEM/TEM rods.',
    imagingType: 'Optical',
    commonsUrl: 'https://commons.wikimedia.org/wiki/File:Pseudomonas_putida_NRRL_B-21.jpg',
    searchQuery: 'Pseudomonas bacteria electron micrograph',
    anatomyParts: [
      { name: 'Polar Flagella Tuft', color: '#65DFBD', description: 'Lophotrichous helical flagella enabling rapid aquatic and rhizosphere motility.' },
      { name: 'Gram-Negative Envelope', color: '#5BA8B5', description: 'Cutaway outer LPS membrane revealing periplasm and inner cytoplasmic membrane.' },
      { name: 'Coiled Nucleoid', color: '#A98AE8', description: 'Circular bacterial chromosome folded densely inside the cytoplasm.' },
      { name: 'Ribosomes', color: '#E9B872', description: 'Abundant 70S ribosomes supporting rapid metabolic enzyme synthesis.' },
    ],
  },
  'achlya-water-mold': {
    commonsFile: 'Saprolegnia on sesamex50.jpg',
    caption: 'Representative Saprolegniaceae water mold micrograph (Saprolegnia on sesame seed, 50×), closely related to Achlya.',
    imagingType: 'Optical',
    isRepresentative: true,
    commonsUrl: 'https://commons.wikimedia.org/wiki/File:Saprolegnia_on_sesamex50.jpg',
    searchQuery: 'Achlya oomycete water mold microscope',
    anatomyParts: [
      { name: 'Coenocytic Hyphae', color: '#E9B872', description: 'Broad branching multinucleate filaments lacking regular cross-walls (septa).' },
      { name: 'Cellulose Cell Wall', color: '#5BA8B5', description: 'Oomycete wall rich in cellulose and β-glucans (unlike chitin in true fungi).' },
      { name: 'Zoosporangium', color: '#65DFBD', description: 'Swollen apical sac housing developing biflagellate zoospores.' },
      { name: 'Zoospores', color: '#A98AE8', description: 'Motile asexual dispersal spores released into freshwater.' },
    ],
  },
  'bdellovibrio-bacteriovorus': {
    commonsFile: 'Slice from electron cryotomogram of Bdellovibrio bacteriovorus cell.jpg',
    caption: 'Electron cryotomogram slice of an actual Bdellovibrio bacteriovorus cell showing its sleek curved vibrio geometry.',
    imagingType: 'Cryo-ET',
    commonsUrl: 'https://commons.wikimedia.org/wiki/File:Slice_from_electron_cryotomogram_of_Bdellovibrio_bacteriovorus_cell.jpg',
    searchQuery: 'Bdellovibrio bacteriovorus electron micrograph',
    anatomyParts: [
      { name: 'Curved Vibrio Body', color: '#E8828A', description: 'Compact 0.3 × 1.2 µm Gram-negative cell adapted for squeezing into host periplasm.' },
      { name: 'Sheathed Polar Flagellum', color: '#65DFBD', description: 'Single thick flagellum encased in an extension of the outer membrane for extreme speed.' },
      { name: 'Invasion Pole', color: '#E9B872', description: 'Specialized apical tip carrying pili and lytic enzymes to breach prey outer membranes.' },
      { name: 'Nucleoid', color: '#A98AE8', description: 'Compact chromosomal DNA inside the slender curved cytoplasm.' },
    ],
  },
  'microcystis-aeruginosa': {
    commonsFile: 'Microcystis aeruginosa 680.jpg',
    caption: 'Micrograph of a buoyant Microcystis aeruginosa cyanobacterial colony.',
    imagingType: 'Optical',
    commonsUrl: 'https://commons.wikimedia.org/wiki/File:Microcystis_aeruginosa_680.jpg',
    searchQuery: 'Microcystis aeruginosa colony micrograph',
    anatomyParts: [
      { name: 'Mucilage Matrix', color: '#5BA8B5', description: 'Translucent extracellular polysaccharide sheath holding cells into floating colonies.' },
      { name: 'Colonial Cocci', color: '#65DFBD', description: 'Tightly clustered spherical cyanobacterial cells (3–7 µm each).' },
      { name: 'Gas Vesicles', color: '#E7F2F2', description: 'Hollow protein cylinders providing buoyancy to stay in sunlit surface layers.' },
      { name: 'Photosynthetic Pigments', color: '#2DC98A', description: 'Chlorophyll a and phycocyanin absorbing solar energy.' },
    ],
  },
  'streptomyces-coelicolor': {
    commonsFile: 'AFM-IR of Streptomyces bacteria.png',
    caption: 'Atomic Force Microscopy–Infrared (AFM-IR) nanoscale image of filamentous Streptomyces bacteria.',
    imagingType: 'AFM-IR',
    commonsUrl: 'https://commons.wikimedia.org/wiki/File:AFM-IR_of_Streptomyces_bacteria.png',
    searchQuery: 'Streptomyces coelicolor spore chain SEM',
    anatomyParts: [
      { name: 'Substrate Mycelium', color: '#A98AE8', description: 'Branching Gram-positive filamentous network foraging inside soil pores.' },
      { name: 'Aerial Hyphae', color: '#65DFBD', description: 'Hydrophobic upright filaments rising into air-filled pore spaces.' },
      { name: 'Coiled Spore Chains', color: '#E9B872', description: 'Spiral chains of dormant arthrospores enabling desiccation survival and dispersal.' },
    ],
  },
  'rhizobium-leguminosarum': {
    commonsFile: 'CSIRO ScienceImage 2483 Rhizobium bacteria.jpg',
    caption: 'CSIRO ScienceImage micrograph of Rhizobium bacteria.',
    imagingType: 'Optical',
    isRepresentative: true,
    commonsUrl: 'https://commons.wikimedia.org/wiki/File:CSIRO_ScienceImage_2483_Rhizobium_bacteria.jpg',
    searchQuery: 'Rhizobium leguminosarum bacteria micrograph',
    anatomyParts: [
      { name: 'Gram-Negative Rod', color: '#65DFBD', description: 'Motile soil rod that transforms into branched bacteroids inside root nodules.' },
      { name: 'Symbiosis Plasmid (pSym)', color: '#E9B872', description: 'Extra-chromosomal DNA ring carrying Nod factor and nitrogenase genes.' },
      { name: 'Chromosomal Nucleoid', color: '#A98AE8', description: 'Main genome encoding core central metabolism.' },
      { name: 'Flagellum', color: '#5BA8B5', description: 'Motility apparatus supporting chemotaxis toward plant root flavonoids.' },
    ],
  },
  'rhizophagus-irregularis': {
    commonsFile: 'Arbuscule.png',
    caption: 'Confocal micrograph of an arbuscule formed by Rhizophagus irregularis inside a host root cortical cell.',
    imagingType: 'Confocal',
    commonsUrl: 'https://commons.wikimedia.org/wiki/File:Arbuscule.png',
    searchQuery: 'Rhizophagus irregularis arbuscule micrograph',
    anatomyParts: [
      { name: 'Lipid-Rich Spore', color: '#E9B872', description: 'Large multinucleate resting spore storing lipids and hundreds of nuclei.' },
      { name: 'Coenocytic Hyphae', color: '#65DFBD', description: 'Broad tubular fungal network mining phosphorus across tiny soil pores.' },
      { name: 'Branched Arbuscule', color: '#A98AE8', description: 'Tree-like intracellular exchange interface trading minerals for plant sugars.' },
    ],
  },
  'azotobacter-vinelandii': {
    commonsFile: 'Azotobacter cells.jpg',
    caption: 'Micrograph of Azotobacter cells showing their characteristic large ovoid morphology.',
    imagingType: 'Optical',
    isRepresentative: true,
    commonsUrl: 'https://commons.wikimedia.org/wiki/File:Azotobacter_cells.jpg',
    searchQuery: 'Azotobacter vinelandii micrograph capsule',
    anatomyParts: [
      { name: 'Alginate Capsule', color: '#5BA8B5', description: 'Thick protective polysaccharide shell aiding moisture retention and cyst formation.' },
      { name: 'Inner Membrane', color: '#65DFBD', description: 'Supports extraordinarily high respiration rate to protect nitrogenase from O₂.' },
      { name: 'Nitrogenase Complexes', color: '#E9B872', description: 'Mo/V/Fe enzyme clusters fixing atmospheric N₂ into ammonium.' },
      { name: 'Polyploid Nucleoids', color: '#A98AE8', description: 'Multiple copies of chromosomal DNA present during active growth.' },
    ],
  },
  'trichoderma-harzianum': {
    commonsFile: 'Trichoderma_harzianum.jpg',
    caption: 'Macro/microscopic reference image of Trichoderma harzianum fungal growth.',
    imagingType: 'Optical',
    commonsUrl: 'https://commons.wikimedia.org/wiki/File:Trichoderma_harzianum.jpg',
    searchQuery: 'Trichoderma harzianum conidiophore microscope',
    anatomyParts: [
      { name: 'Septate Hyphae', color: '#E9B872', description: 'Branching true fungal filaments divided by internal chitinous septa.' },
      { name: 'Conidiophore Stalk', color: '#5BA8B5', description: 'Pyramidal branched spore-bearing structure emerging from the mycelium.' },
      { name: 'Green Conidia Clusters', color: '#65DFBD', description: 'Globose asexual spores giving Trichoderma its signature emerald pigment.' },
    ],
  },
  'saccharomyces-cerevisiae': {
    commonsFile: 'Saccharomyces cerevisiae SEM.jpg',
    caption: 'Scanning electron micrograph (SEM) of budding Saccharomyces cerevisiae yeast cells.',
    imagingType: 'SEM',
    commonsUrl: 'https://commons.wikimedia.org/wiki/File:Saccharomyces_cerevisiae_SEM.jpg',
    searchQuery: 'Saccharomyces cerevisiae SEM budding yeast',
    anatomyParts: [
      { name: 'Glucan/Chitin Cell Wall', color: '#E9B872', description: 'Layered eukaryotic fungal wall providing osmotic and structural stability.' },
      { name: 'Emerging Bud & Scar Ring', color: '#65DFBD', description: 'Asymmetric daughter bud joined by a chitin-rich septal collar (bud scar).' },
      { name: 'Nucleus', color: '#A98AE8', description: 'Membrane-bound nucleus housing 16 linear yeast chromosomes.' },
      { name: 'Central Vacuole', color: '#5BA8B5', description: 'Large acidic organelle regulating ion storage, pH, and recycling.' },
      { name: 'Mitochondria', color: '#E8828A', description: 'Active under aerobic respiration; scaled back during Crabtree fermentation.' },
    ],
  },
  'lactiplantibacillus-plantarum': {
    commonsFile: 'Lactobacillus (Gram+).jpg',
    caption: 'Representative Gram-positive rod chain micrograph of Lactobacillaceae bacteria.',
    imagingType: 'Optical',
    isRepresentative: true,
    commonsUrl: 'https://commons.wikimedia.org/wiki/File:Lactobacillus_(Gram+).jpg',
    searchQuery: 'Lactiplantibacillus plantarum micrograph Gram',
    anatomyParts: [
      { name: 'Thick Peptidoglycan Wall', color: '#65DFBD', description: 'Rigid Gram-positive envelope conferring strong acid and osmotic tolerance.' },
      { name: 'Short Rod Chain', color: '#5BA8B5', description: 'Non-motile bacilli commonly dividing into pairs or short chains.' },
      { name: 'Nucleoid DNA', color: '#A98AE8', description: 'Compact ~3.3 Mb chromosome encoding versatile carbohydrate pathways.' },
      { name: 'Ribosomes', color: '#E9B872', description: 'Protein machinery driving glycolytic lactic acid fermentation.' },
    ],
  },
  'fructilactobacillus-sanfranciscensis': {
    commonsFile: 'Lactobacillus sanfranciscensis - Steven Bodzin - 107773285.jpeg',
    caption: 'Reference image of Fructilactobacillus (formerly Lactobacillus) sanfranciscensis.',
    imagingType: 'Optical',
    commonsUrl: 'https://commons.wikimedia.org/wiki/File:Lactobacillus_sanfranciscensis_-_Steven_Bodzin_-_107773285.jpeg',
    searchQuery: 'Lactobacillus sanfranciscensis sourdough microscope',
    anatomyParts: [
      { name: 'Acid-Tolerant Cell Wall', color: '#A98AE8', description: 'Thick Gram-positive peptidoglycan shell thriving at pH 4.0–5.5.' },
      { name: 'Slender Rod Pairs', color: '#65DFBD', description: 'Characteristic narrow bacilli adapted to cereal dough matrices.' },
      { name: 'Maltose Transport Core', color: '#E9B872', description: 'Metabolic zone exporting free glucose for mutualistic sourdough yeasts.' },
    ],
  },
  'acetobacter-aceti': {
    commonsFile: 'C0015116-Acetobacter Aceti Bacteria.jpg',
    caption: 'Micrograph of Acetobacter aceti ellipsoidal rod bacteria.',
    imagingType: 'Optical',
    commonsUrl: 'https://commons.wikimedia.org/wiki/File:C0015116-Acetobacter_Aceti_Bacteria.jpg',
    searchQuery: 'Acetobacter aceti electron micrograph',
    anatomyParts: [
      { name: 'Outer Gram-Negative Wall', color: '#5BA8B5', description: 'Cell envelope hosting periplasmic acetic-acid resistance layers.' },
      { name: 'Dehydrogenase Complexes', color: '#E9B872', description: 'Membrane-bound enzymes oxidizing ethanol directly into acetic acid.' },
      { name: 'Nucleoid', color: '#A98AE8', description: 'Circular chromosome inside the short ellipsoidal rod.' },
    ],
  },
  'methanobrevibacter-smithii': {
    commonsFile: 'Methanobrevibacter smithii.png',
    caption: 'Reference microscopy image of Methanobrevibacter smithii archaeal cells.',
    imagingType: 'Optical',
    commonsUrl: 'https://commons.wikimedia.org/wiki/File:Methanobrevibacter_smithii.png',
    searchQuery: 'Methanobrevibacter smithii micrograph',
    anatomyParts: [
      { name: 'Pseudomurein Wall', color: '#A98AE8', description: 'Distinct archaeal wall polymer replacing bacterial peptidoglycan.' },
      { name: 'Ether-Lipid Membrane', color: '#65DFBD', description: 'Branched isoprenoid membrane lipids stabilizing anoxic energy gradients.' },
      { name: 'Diplococcobacillus Form', color: '#5BA8B5', description: 'Characteristic paired short oval rods seen in anaerobic consortia.' },
      { name: 'Methanogenesis Core', color: '#E9B872', description: 'Enzymatic machinery reducing CO₂ with H₂ to produce CH₄.' },
    ],
  },
  'nitrosopumilus-maritimus': {
    commonsFile: 'ThaspiviridaeFig1rv2.png',
    caption: 'Scientific figure depicting Nitrosopumilus maritimus ammonia-oxidizing archaea cells.',
    imagingType: 'Diagram',
    commonsUrl: 'https://commons.wikimedia.org/wiki/File:ThaspiviridaeFig1rv2.png',
    searchQuery: 'Nitrosopumilus maritimus electron micrograph',
    anatomyParts: [
      { name: 'Crystalline S-Layer', color: '#65DFBD', description: 'Geometric hexagonal protein lattice enveloping the ultra-small cell.' },
      { name: 'Crenarchaeol Membrane', color: '#5BA8B5', description: 'Specialized tetraether archaeal lipid membrane.' },
      { name: 'Tiny Rod Morphology', color: '#A98AE8', description: 'Remarkably slender 0.2 × 0.7 µm rod maximizing surface-to-volume ratio.' },
      { name: 'AmoA Oxidation Sites', color: '#E9B872', description: 'Membrane ammonia monooxygenase complexes oxidizing NH₃ to NO₂⁻.' },
    ],
  },
  'escherichia-phage-t4': {
    commonsFile: 'T4 phage EM.jpg',
    caption: 'Transmission electron micrograph (TEM) of an actual Bacteriophage T4 virion.',
    imagingType: 'TEM',
    commonsUrl: 'https://commons.wikimedia.org/wiki/File:T4_phage_EM.jpg',
    searchQuery: 'Bacteriophage T4 electron micrograph TEM',
    anatomyParts: [
      { name: 'Prolate Icosahedral Head', color: '#E8828A', description: 'Geometric protein capsid enclosing the ~169 kb double-stranded DNA genome.' },
      { name: 'Packaged dsDNA Core', color: '#65DFBD', description: 'Tightly spooled viral genome visible in X-ray/cutaway view.' },
      { name: 'Collar & Whiskers', color: '#E9B872', description: 'Connector ring attaching the capsid head to the contractile tail.' },
      { name: 'Contractile Tail Sheath', color: '#A98AE8', description: 'Helical protein sheath that compresses like a syringe during genome injection.' },
      { name: 'Baseplate & Spikes', color: '#5BA8B5', description: 'Hexagonal docking hub triggering sheath contraction upon receptor contact.' },
      { name: '6 Long Tail Fibers', color: '#E8828A', description: 'Articulated receptor-binding legs recognizing host outer membrane proteins.' },
    ],
  },
  'tobacco-mosaic-virus': {
    commonsFile: 'TobaccoMosaicVirus.jpg',
    caption: 'Transmission electron micrograph (TEM) of rigid helical Tobacco mosaic virus (TMV) rods.',
    imagingType: 'TEM',
    commonsUrl: 'https://commons.wikimedia.org/wiki/File:TobaccoMosaicVirus.jpg',
    searchQuery: 'Tobacco mosaic virus TEM micrograph',
    anatomyParts: [
      { name: 'Helical Coat Subunits', color: '#A98AE8', description: '~2,130 identical protein capsomeres stacked spirally into a rigid cylinder.' },
      { name: 'ssRNA Genome Helix', color: '#65DFBD', description: 'Positive-sense single-stranded RNA winding through the inner protein groove.' },
      { name: 'Hollow Central Channel', color: '#5BA8B5', description: '4 nm wide axial lumen running the full 300 nm length of the virion.' },
    ],
  },
};
