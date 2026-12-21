export type OrganismCategory =
  | 'Bacteria'
  | 'Fungi'
  | 'Viruses'
  | 'Algae'
  | 'Protozoa'
  | 'Archaea';

export type MorphologyType =
  | 'rod'
  | 'coccus'
  | 'filament'
  | 'alga'
  | 'ciliate'
  | 'yeast'
  | 'hypha'
  | 'phage'
  | 'archaeon'
  | 'spiral'
  | 'rod-virus'
  | 'colony';

export interface ScientificRef {
  title: string;
  source: string;
  url: string;
}

export interface OrganismProfile {
  id: string;
  scientificName: string;
  commonName: string;
  category: OrganismCategory;
  ncbiTaxId: string;
  ecosystems: ('freshwater' | 'soil' | 'fermentation')[];
  morphology: string;
  morphologyType: MorphologyType;
  sizeRange: string;
  cellStructure: string;
  habitat: string;
  metabolism: string;
  oxygenRequirement: string;
  optimalTempC: string;
  optimalPh: string;
  ecologicalRole: string;
  ecologicalImportance: string;
  keyFacts: string[];
  interactions: string[];
  classification: {
    domain: string;
    phylum: string;
    class: string;
    order: string;
    family: string;
    genus: string;
  };
  accentColor: string;
  references: ScientificRef[];
}

export const ORGANISMS: OrganismProfile[] = [
  {
    id: 'chlamydomonas-reinhardtii',
    scientificName: 'Chlamydomonas reinhardtii',
    commonName: 'Freshwater Green Microalga',
    category: 'Algae',
    ncbiTaxId: '3055',
    ecosystems: ['freshwater'],
    morphology: 'Unicellular ovoid cell with two anterior flagella',
    morphologyType: 'alga',
    sizeRange: '7–10 µm diameter',
    cellStructure:
      'Eukaryotic; cellulose-free hydroxyproline-rich glycoprotein cell wall, single large cup-shaped chloroplast containing a pyrenoid, light-sensing eyespot (stigma), and contractile vacuoles.',
    habitat: 'Temperate freshwater ponds, moist soils, and sunlit aquatic columns.',
    metabolism:
      'Photoautotrophic (oxygenic photosynthesis); capable of heterotrophic growth on acetate in darkness and facultative hydrogen production under sulfur deprivation.',
    oxygenRequirement: 'Aerobic (produces O₂ in light)',
    optimalTempC: '20–25 °C',
    optimalPh: '6.5–7.5',
    ecologicalRole: 'Primary producer converting light, CO₂, and inorganic nutrients into biomass and dissolved O₂.',
    ecologicalImportance:
      'Forms the energetic foundation of freshwater food webs, oxygenates sunlit surface layers, and serves as a model organism for photosynthesis, flagellar motility, and chloroplast genetics.',
    keyFacts: [
      'Uses channelrhodopsin photoreceptors in its eyespot for phototaxis toward optimal light intensity.',
      'Contains a pyrenoid organelle that concentrates CO₂ around RuBisCO to improve carbon fixation efficiency.',
      'Widely studied in bioenergetics, circadian rhythm research, and algal ecology.',
    ],
    interactions: [
      'Grazed upon by filter-feeding ciliates such as Paramecium caudatum.',
      'Exchanges vitamins and organic exudates with heterotrophic aquatic bacteria in the phycosphere.',
      'Competes with cyanobacteria such as Microcystis aeruginosa for dissolved phosphorus and nitrogen.',
    ],
    classification: {
      domain: 'Eukaryota',
      phylum: 'Chlorophyta',
      class: 'Chlorophyceae',
      order: 'Chlamydomonadales',
      family: 'Chlamydomonadaceae',
      genus: 'Chlamydomonas',
    },
    accentColor: '#65DFBD',
    references: [
      {
        title: 'NCBI Taxonomy: Chlamydomonas reinhardtii (txid:3055)',
        source: 'NCBI Taxonomy Browser',
        url: 'https://www.ncbi.nlm.nih.gov/Taxonomy/Browser/wwwtax.cgi?id=3055',
      },
      {
        title: 'Chlamydomonas: An Algal Model for Photosynthesis and Cilia Biology',
        source: 'PubMed / Plant Cell',
        url: 'https://pubmed.ncbi.nlm.nih.gov/?term=Chlamydomonas+reinhardtii+model+organism',
      },
    ],
  },
  {
    id: 'synechocystis-pcc6803',
    scientificName: 'Synechocystis sp. PCC 6803',
    commonName: 'Unicellular Freshwater Cyanobacterium',
    category: 'Bacteria',
    ncbiTaxId: '1148',
    ecosystems: ['freshwater'],
    morphology: 'Spherical (coccus) unicellular cyanobacterium',
    morphologyType: 'coccus',
    sizeRange: '1.5–2.5 µm diameter',
    cellStructure:
      'Gram-negative prokaryotic cell envelope with inner thylakoid membrane sheets carrying phycobilisomes, peptidoglycan layer, and carboxysomes for carbon fixation.',
    habitat: 'Freshwater lakes, reservoirs, and oligotrophic-to-mesotrophic aquatic surfaces.',
    metabolism:
      'Photoautotrophic (oxygenic photosynthesis) with mixotrophic capacity for glucose uptake under low-light conditions.',
    oxygenRequirement: 'Aerobic (oxygen-evolving phototroph)',
    optimalTempC: '25–30 °C',
    optimalPh: '7.0–8.0',
    ecologicalRole: 'Cyanobacterial primary producer contributing to dissolved oxygen and carbon fixation.',
    ecologicalImportance:
      'Cyanobacteria drove the Great Oxidation Event over two billion years ago and remain major contributors to global aquatic primary productivity and nitrogen/carbon cycles.',
    keyFacts: [
      'One of the first photosynthetic organisms to have its complete genome sequenced (1996).',
      'Naturally competent, enabling foundational discoveries in photosynthetic electron transport.',
      'Uses phycocyanin and chlorophyll a to harvest green-to-red wavelengths of sunlight.',
    ],
    interactions: [
      'Competes with eukaryotic green microalgae for inorganic phosphate and nitrate.',
      'Supplies dissolved organic carbon to heterotrophic bacteria.',
      'Susceptible to grazing by protozoa and lysis by aquatic cyanophages.',
    ],
    classification: {
      domain: 'Bacteria',
      phylum: 'Cyanobacteriota',
      class: 'Cyanophyceae',
      order: 'Synechococcales',
      family: 'Merismopediaceae',
      genus: 'Synechocystis',
    },
    accentColor: '#5BA8B5',
    references: [
      {
        title: 'NCBI Taxonomy: Synechocystis sp. PCC 6803 (txid:1148)',
        source: 'NCBI Taxonomy Browser',
        url: 'https://www.ncbi.nlm.nih.gov/Taxonomy/Browser/wwwtax.cgi?id=1148',
      },
      {
        title: 'CyanoBase / Synechocystis sp. PCC 6803 Literature',
        source: 'PubMed',
        url: 'https://pubmed.ncbi.nlm.nih.gov/?term=Synechocystis+PCC+6803+ecology+photosynthesis',
      },
    ],
  },
  {
    id: 'paramecium-caudatum',
    scientificName: 'Paramecium caudatum',
    commonName: 'Slipper-Shaped Freshwater Ciliate',
    category: 'Protozoa',
    ncbiTaxId: '5885',
    ecosystems: ['freshwater'],
    morphology: 'Elongated slipper-shaped unicellular ciliate',
    morphologyType: 'ciliate',
    sizeRange: '170–290 µm length',
    cellStructure:
      'Eukaryotic; covered in thousands of coordinated motile cilia, oral groove lined with feeding cilia, macronucleus and single micronucleus, digestive food vacuoles, and dual star-shaped contractile vacuoles.',
    habitat: 'Stagnant and slow-moving freshwater ponds rich in decaying vegetation and bacteria.',
    metabolism:
      'Chemoheterotrophic phagotroph; sweeps suspended bacteria, yeasts, and small microalgae into its cytostome to form food vacuoles.',
    oxygenRequirement: 'Aerobic',
    optimalTempC: '20–26 °C',
    optimalPh: '6.5–7.5',
    ecologicalRole: 'Bacterivore and secondary consumer regulating bacterial and microalgal biomass.',
    ecologicalImportance:
      'Mediates the microbial loop by transferring bacterial and algal energy up to larger aquatic invertebrates while remineralizing nitrogen and phosphorus through excretion.',
    keyFacts: [
      'Demonstrated classic competitive exclusion experiments alongside P. aurelia (Gause, 1934).',
      'Uses contractile vacuoles continuously to expel excess osmotic water entering the cell in hypotonic freshwater.',
      'Exhibits rapid avoiding reactions driven by voltage-gated calcium channels reversing ciliary beat.',
    ],
    interactions: [
      'Predates on aquatic heterotrophic bacteria and small microalgae.',
      'Excretes ammonium and inorganic phosphate that recycle nutrients back to primary producers.',
      'Can undergo competitive pressure from other ciliates sharing the same bacterial prey.',
    ],
    classification: {
      domain: 'Eukaryota',
      phylum: 'Ciliophora',
      class: 'Oligohymenophorea',
      order: 'Peniculida',
      family: 'Parameciidae',
      genus: 'Paramecium',
    },
    accentColor: '#A98AE8',
    references: [
      {
        title: 'NCBI Taxonomy: Paramecium caudatum (txid:5885)',
        source: 'NCBI Taxonomy Browser',
        url: 'https://www.ncbi.nlm.nih.gov/Taxonomy/Browser/wwwtax.cgi?id=5885',
      },
      {
        title: 'Microbial Loop and Ciliate Grazing Dynamics',
        source: 'PubMed',
        url: 'https://pubmed.ncbi.nlm.nih.gov/?term=Paramecium+caudatum+grazing+freshwater',
      },
    ],
  },
  {
    id: 'pseudomonas-putida',
    scientificName: 'Pseudomonas putida',
    commonName: 'Metabolically Versatile Heterotrophic Bacterium',
    category: 'Bacteria',
    ncbiTaxId: '303',
    ecosystems: ['freshwater', 'soil'],
    morphology: 'Straight or slightly curved rod (bacillus) with polar flagella',
    morphologyType: 'rod',
    sizeRange: '0.5–1.0 × 1.5–4.0 µm',
    cellStructure:
      'Gram-negative cell envelope with outer lipopolysaccharide membrane, periplasmic space, thin peptidoglycan layer, and lophotrichous polar flagella for active motility.',
    habitat: 'Freshwater sediments, streams, rhizosphere soil, and organic-rich interfaces.',
    metabolism:
      'Chemoheterotrophic, strictly aerobic; degrades diverse organic substrates including aromatic compounds, organic acids, and amino acids.',
    oxygenRequirement: 'Obligate aerobe',
    optimalTempC: '25–30 °C',
    optimalPh: '6.5–7.5',
    ecologicalRole: 'Decomposer and organic-matter mineralizer recycling dissolved organic carbon.',
    ecologicalImportance:
      'Clears dissolved organic compounds from water and soil, contributes to natural bioremediation of aromatic pollutants, and can colonize plant roots to promote growth.',
    keyFacts: [
      'Possesses a broad enzymatic repertoire for degrading complex aromatic molecules.',
      'Forms robust biofilms on submerged aquatic surfaces and root exudate zones.',
      'Non-pathogenic saprophyte widely classified as a biosafety-level-1 model soil and water bacterium.',
    ],
    interactions: [
      'Breaks down algal exudates and detritus into inorganic nutrients (remineralization).',
      'Served as prey for aquatic ciliates such as Paramecium and predatory bacteria like Bdellovibrio.',
      'May secrete siderophores (pyoverdine) to scavenge iron under limiting conditions.',
    ],
    classification: {
      domain: 'Bacteria',
      phylum: 'Pseudomonadota',
      class: 'Gammaproteobacteria',
      order: 'Pseudomonadales',
      family: 'Pseudomonadaceae',
      genus: 'Pseudomonas',
    },
    accentColor: '#65DFBD',
    references: [
      {
        title: 'NCBI Taxonomy: Pseudomonas putida (txid:303)',
        source: 'NCBI Taxonomy Browser',
        url: 'https://www.ncbi.nlm.nih.gov/Taxonomy/Browser/wwwtax.cgi?id=303',
      },
      {
        title: 'Pseudomonas putida Ecology and Environmental Metabolism',
        source: 'PubMed',
        url: 'https://pubmed.ncbi.nlm.nih.gov/?term=Pseudomonas+putida+environmental+bioremediation',
      },
    ],
  },
  {
    id: 'achlya-water-mold',
    scientificName: 'Achlya spp.',
    commonName: 'Freshwater Filamentous Water Mold',
    category: 'Fungi',
    ncbiTaxId: '4751',
    ecosystems: ['freshwater'],
    morphology: 'Coenocytic branching filamentous hyphae (fungus-like oomycete)',
    morphologyType: 'hypha',
    sizeRange: 'Hyphal width 15–50 µm',
    cellStructure:
      'Eukaryotic filamentous oomycete (Stramenopiles; historically grouped with aquatic fungi due to convergent morphology). Cell walls contain cellulose and β-glucans rather than true fungal chitin.',
    habitat: 'Freshwater streams, lakes, ponds, and submerged decaying plant debris.',
    metabolism:
      'Chemoheterotrophic saprotroph; secretes extracellular hydrolytic enzymes to digest polymeric organic debris and absorbs soluble nutrients.',
    oxygenRequirement: 'Aerobic',
    optimalTempC: '18–25 °C',
    optimalPh: '6.0–7.5',
    ecologicalRole: 'Detritivore and polymer decomposer bridging coarse organic matter and soluble nutrient pools.',
    ecologicalImportance:
      'Accelerates breakdown of fallen leaves and organic detritus in freshwater ecosystems, releasing dissolved monomers usable by aquatic bacteria. (Note: taxonomically an oomycete, not a true member of Kingdom Fungi, illustrating convergent fungal ecology.)',
    keyFacts: [
      'Scientifically distinct from true fungi (Ascomycota/Basidiomycota) despite forming classic mycelial mats.',
      'Produces biflagellate zoospores to colonize newly submerged organic matter.',
      'Highlighted in microbial ecology courses to teach the distinction between true fungi and fungal-like oomycetes.',
    ],
    interactions: [
      'Breaks down particulate organic matter into smaller molecules accessible to heterotrophic bacteria.',
      'Competes with true aquatic hyphomycetes for submerged detrital carbon.',
      'Provides structural biofilm habitat on aquatic substrates.',
    ],
    classification: {
      domain: 'Eukaryota',
      phylum: 'Oomycota (Stramenopiles)',
      class: 'Peronosporea',
      order: 'Saprolegniales',
      family: 'Saprolegniaceae',
      genus: 'Achlya',
    },
    accentColor: '#E9B872',
    references: [
      {
        title: 'NCBI Taxonomy: Achlya (txid:4751)',
        source: 'NCBI Taxonomy Browser',
        url: 'https://www.ncbi.nlm.nih.gov/Taxonomy/Browser/wwwtax.cgi?id=4751',
      },
      {
        title: 'Aquatic Oomycetes and True Fungi in Freshwater Decomposition',
        source: 'PubMed',
        url: 'https://pubmed.ncbi.nlm.nih.gov/?term=Achlya+freshwater+decomposition+oomycete',
      },
    ],
  },
  {
    id: 'bdellovibrio-bacteriovorus',
    scientificName: 'Bdellovibrio bacteriovorus',
    commonName: 'Predatory Gram-Negative Bacterium',
    category: 'Bacteria',
    ncbiTaxId: '823',
    ecosystems: ['freshwater', 'soil'],
    morphology: 'Tiny curved rod (vibrio) with single sheathed polar flagellum',
    morphologyType: 'spiral',
    sizeRange: '0.25–0.4 × 1.0–1.5 µm',
    cellStructure:
      'Gram-negative cell with high-speed polar flagellum capable of propelling the cell at over 100 body lengths per second in liquid environments.',
    habitat: 'Freshwater rivers, lakes, marine sediments, wastewater biofilms, and moist soils.',
    metabolism:
      'Predatory chemoheterotroph; invades the periplasm of other Gram-negative bacteria, forming a bdelloplast where it digests host macromolecules and replicates.',
    oxygenRequirement: 'Aerobic',
    optimalTempC: '25–30 °C',
    optimalPh: '6.8–7.8',
    ecologicalRole: 'Prokaryotic predator exerting top-down control on Gram-negative bacterial populations.',
    ecologicalImportance:
      'Shapes microbial community composition and prevents dominance by single fast-growing Gram-negative bacterial lineages across aquatic and soil biofilms.',
    keyFacts: [
      'Forms a temporary spherical host-predator structure called a bdelloplast during predation.',
      'Releases cellular debris after lysis, stimulating nutrient turnover inside biofilms.',
      'Actively studied in ecological modeling of bacterial predator-prey dynamics.',
    ],
    interactions: [
      'Predates upon Gram-negative bacteria including Pseudomonas and Escherichia species.',
      'Liberates intracellular nutrients that feed neighboring non-prey microorganisms.',
      'Can itself be grazed by larger protozoa in open water.',
    ],
    classification: {
      domain: 'Bacteria',
      phylum: 'Bdellovibrionota',
      class: 'Bdellovibrionia',
      order: 'Bdellovibrionales',
      family: 'Bdellovibrionaceae',
      genus: 'Bdellovibrio',
    },
    accentColor: '#E8828A',
    references: [
      {
        title: 'NCBI Taxonomy: Bdellovibrio bacteriovorus (txid:823)',
        source: 'NCBI Taxonomy Browser',
        url: 'https://www.ncbi.nlm.nih.gov/Taxonomy/Browser/wwwtax.cgi?id=823',
      },
      {
        title: 'Predation by Bdellovibrio bacteriovorus in Microbial Ecosystems',
        source: 'PubMed',
        url: 'https://pubmed.ncbi.nlm.nih.gov/?term=Bdellovibrio+bacteriovorus+predation+ecology',
      },
    ],
  },
  {
    id: 'microcystis-aeruginosa',
    scientificName: 'Microcystis aeruginosa',
    commonName: 'Bloom-Forming Freshwater Cyanobacterium',
    category: 'Algae',
    ncbiTaxId: '1126',
    ecosystems: ['freshwater'],
    morphology: 'Spherical cells embedded in buoyant mucilaginous colonies',
    morphologyType: 'colony',
    sizeRange: 'Individual cells 3–7 µm; colonies up to mm scale',
    cellStructure:
      'Prokaryotic cyanobacterium (ecologically studied with phytoplankton/algae). Contains intracellular gas vesicles for vertical buoyancy regulation and a thick extracellular mucilage sheath.',
    habitat: 'Warm, nutrient-enriched (eutrophic) freshwater lakes, ponds, and slow rivers.',
    metabolism: 'Photoautotrophic (oxygenic photosynthesis) with strong affinity for warm, stratified water.',
    oxygenRequirement: 'Aerobic (produces O₂ in light; blooms cause nocturnal/decay O₂ depletion)',
    optimalTempC: '25–32 °C',
    optimalPh: '7.5–9.0',
    ecologicalRole: 'Opportunistic bloom-former indicating eutrophic nutrient overload.',
    ecologicalImportance:
      'Illustrates how excess phosphorus/nitrogen and elevated temperatures can tip freshwater equilibria toward harmful cyanobacterial blooms, shading out benthic life and depleting dissolved oxygen when blooms collapse. Note: taxonomically a bacterium (Cyanobacteriota), grouped here under aquatic phototrophs for ecological comparison.',
    keyFacts: [
      'Uses proteinaceous gas vesicles to float to surface waters and shade out competing green microalgae.',
      'Some strains produce secondary metabolites (microcystins), making bloom monitoring critical for water safety.',
      'Strictly referenced here for theoretical water-quality ecology; no culturing instructions provided.',
    ],
    interactions: [
      'Outcompetes Chlamydomonas and other green algae under warm, nutrient-rich, stratified conditions.',
      'Mucilaginous sheath harbors diverse heterotrophic epibiont bacteria.',
      'Bloom decay triggers massive heterotrophic bacterial respiration and hypoxia.',
    ],
    classification: {
      domain: 'Bacteria (Cyanobacteriota)',
      phylum: 'Cyanobacteriota',
      class: 'Cyanophyceae',
      order: 'Chroococcales',
      family: 'Microcystaceae',
      genus: 'Microcystis',
    },
    accentColor: '#5BA8B5',
    references: [
      {
        title: 'NCBI Taxonomy: Microcystis aeruginosa (txid:1126)',
        source: 'NCBI Taxonomy Browser',
        url: 'https://www.ncbi.nlm.nih.gov/Taxonomy/Browser/wwwtax.cgi?id=1126',
      },
      {
        title: 'Cyanobacterial Bloom Ecology and Eutrophication',
        source: 'PubMed',
        url: 'https://pubmed.ncbi.nlm.nih.gov/?term=Microcystis+aeruginosa+eutrophication+temperature',
      },
    ],
  },
  {
    id: 'streptomyces-coelicolor',
    scientificName: 'Streptomyces coelicolor',
    commonName: 'Filamentous Soil Actinomycete',
    category: 'Bacteria',
    ncbiTaxId: '1902',
    ecosystems: ['soil'],
    morphology: 'Branching filamentous hyphae producing coiled aerial spore chains',
    morphologyType: 'hypha',
    sizeRange: 'Hyphal width 0.5–1.0 µm',
    cellStructure:
      'Gram-positive high-G+C actinobacterium forming substrate mycelium inside soil pores and hydrophobic aerial hyphae that differentiate into chains of dormant spores.',
    habitat: 'Well-aerated agricultural, forest, and grassland soils worldwide.',
    metabolism:
      'Chemoheterotrophic aerobe; secretes cellulases, chitinases, and proteases to break down recalcitrant organic polymers.',
    oxygenRequirement: 'Obligate aerobe',
    optimalTempC: '25–30 °C',
    optimalPh: '6.5–7.5',
    ecologicalRole: 'Decomposer of complex polymers and producer of bioactive secondary metabolites.',
    ecologicalImportance:
      'Releases geosmin (the classic earthy aroma of rain-soaked soil), recycles chitin and cellulose into humus, and represents the bacterial genus responsible for a large share of clinically useful antibiotics.',
    keyFacts: [
      'Possesses an unusual linear chromosome (~8.7 Mb) with over 20 biosynthetic gene clusters.',
      'Produces distinctive pigmented antibiotics (actinorhodin and undecylprodigiosin) under nutrient stress.',
      'Exhibits a complex multicellular-like developmental cycle convergent with filamentous fungi.',
    ],
    interactions: [
      'Competes with neighboring soil microbes via antibiotic secondary metabolite secretion.',
      'Decomposes fungal chitin and plant debris alongside saprotrophic fungi.',
      'Forms cooperative associations in plant rhizospheres by suppressing certain plant pathogens.',
    ],
    classification: {
      domain: 'Bacteria',
      phylum: 'Actinomycetota',
      class: 'Actinomycetes',
      order: 'Kitasatosporales',
      family: 'Streptomycetaceae',
      genus: 'Streptomyces',
    },
    accentColor: '#A98AE8',
    references: [
      {
        title: 'NCBI Taxonomy: Streptomyces coelicolor (txid:1902)',
        source: 'NCBI Taxonomy Browser',
        url: 'https://www.ncbi.nlm.nih.gov/Taxonomy/Browser/wwwtax.cgi?id=1902',
      },
      {
        title: 'Soil Actinomycetes and Polymer Degradation',
        source: 'PubMed',
        url: 'https://pubmed.ncbi.nlm.nih.gov/?term=Streptomyces+coelicolor+soil+ecology',
      },
    ],
  },
  {
    id: 'rhizobium-leguminosarum',
    scientificName: 'Rhizobium leguminosarum',
    commonName: 'Nitrogen-Fixing Root Nodule Bacterium',
    category: 'Bacteria',
    ncbiTaxId: '384',
    ecosystems: ['soil'],
    morphology: 'Pleomorphic rod; differentiates into branched bacteroids in nodules',
    morphologyType: 'rod',
    sizeRange: '0.5–0.9 × 1.2–3.0 µm',
    cellStructure:
      'Gram-negative cell envelope carrying symbiosis plasmids (pSym) encoding Nod factors and the nitrogenase enzyme complex.',
    habitat: 'Temperate soils and specialized root nodules of legume plants (peas, clover, vetch).',
    metabolism:
      'Chemoheterotrophic aerobe in soil; performs biological nitrogen fixation (N₂ → NH₃) inside microaerobic root nodules protected by plant leghemoglobin.',
    oxygenRequirement: 'Aerobic (microaerobic niche required for active nitrogenase)',
    optimalTempC: '20–28 °C',
    optimalPh: '6.0–7.5',
    ecologicalRole: 'Symbiotic diazotroph introducing bioavailable nitrogen into terrestrial ecosystems.',
    ecologicalImportance:
      'Converts inert atmospheric N₂ into ammonium usable by plants, reducing dependence on synthetic nitrogen fertilizers and sustaining soil fertility.',
    keyFacts: [
      'Chemical signaling (flavonoids ↔ Nod factors) initiates root-hair curling and nodule formation.',
      'Nitrogenase is irreversibly inactivated by free O₂, so the host produces leghemoglobin to buffer oxygen.',
      'Classic textbook model of terrestrial ecological mutualism.',
    ],
    interactions: [
      'Mutualism with legumes: exchanges fixed ammonium for plant photosynthetic sugars (malate/succinate).',
      'Competes with other soil rhizobia strains for root colonization sites.',
      'Enriches bulk soil nitrogen upon nodule senescence, benefiting neighboring soil microbes.',
    ],
    classification: {
      domain: 'Bacteria',
      phylum: 'Pseudomonadota',
      class: 'Alphaproteobacteria',
      order: 'Hyphomicrobiales',
      family: 'Rhizobiaceae',
      genus: 'Rhizobium',
    },
    accentColor: '#65DFBD',
    references: [
      {
        title: 'NCBI Taxonomy: Rhizobium leguminosarum (txid:384)',
        source: 'NCBI Taxonomy Browser',
        url: 'https://www.ncbi.nlm.nih.gov/Taxonomy/Browser/wwwtax.cgi?id=384',
      },
      {
        title: 'Legume–Rhizobium Symbiosis and Nitrogen Fixation',
        source: 'PubMed',
        url: 'https://pubmed.ncbi.nlm.nih.gov/?term=Rhizobium+leguminosarum+nitrogen+fixation+mutualism',
      },
    ],
  },
  {
    id: 'rhizophagus-irregularis',
    scientificName: 'Rhizophagus irregularis',
    commonName: 'Arbuscular Mycorrhizal Soil Fungus',
    category: 'Fungi',
    ncbiTaxId: '588596',
    ecosystems: ['soil'],
    morphology: 'Coenocytic extraradical hyphae forming intraradical arbuscules and vesicles',
    morphologyType: 'hypha',
    sizeRange: 'Hyphae 2–10 µm; spores 50–150 µm',
    cellStructure:
      'Obligate biotrophic eukaryote with multinucleate hyphae containing chitin-rich walls; develops tree-like arbuscules inside plant root cortical cells for nutrient exchange.',
    habitat: 'Root zones (rhizospheres) of over 70% of terrestrial vascular plant families.',
    metabolism: 'Obligate biotroph receiving host plant hexoses and lipids; cannot complete lifecycle without a living host.',
    oxygenRequirement: 'Aerobic',
    optimalTempC: '18–26 °C',
    optimalPh: '5.5–7.5',
    ecologicalRole: 'Symbiotic nutrient-foraging fungus expanding effective root absorptive surface area.',
    ecologicalImportance:
      'Drastically improves plant phosphorus and zinc uptake, stabilizes soil aggregates via glomalin-related proteins, and interconnects soil carbon cycling.',
    keyFacts: [
      'Forms extensive hyphal networks that bridge microscopic soil pores inaccessible to plant roots.',
      'Represents an ancient symbiosis dating back over 400 million years to early land colonization.',
      'Widely used model species in mycorrhizal genomics and terrestrial ecology.',
    ],
    interactions: [
      'Mutualism with vascular plants: trades phosphorus, nitrogen, and water for photosynthetically fixed carbon.',
      'Hyphosphere recruits specialized phosphate-solubilizing soil bacteria.',
      'Improves host tolerance to drought and certain soil-borne stresses.',
    ],
    classification: {
      domain: 'Eukaryota',
      phylum: 'Mucoromycota (Glomeromycotina)',
      class: 'Glomeromycetes',
      order: 'Glomerales',
      family: 'Glomeraceae',
      genus: 'Rhizophagus',
    },
    accentColor: '#E9B872',
    references: [
      {
        title: 'NCBI Taxonomy: Rhizophagus irregularis (txid:588596)',
        source: 'NCBI Taxonomy Browser',
        url: 'https://www.ncbi.nlm.nih.gov/Taxonomy/Browser/wwwtax.cgi?id=588596',
      },
      {
        title: 'Arbuscular Mycorrhizal Networks and Phosphorus Cycling',
        source: 'PubMed',
        url: 'https://pubmed.ncbi.nlm.nih.gov/?term=Rhizophagus+irregularis+mycorrhizal+phosphorus',
      },
    ],
  },
  {
    id: 'azotobacter-vinelandii',
    scientificName: 'Azotobacter vinelandii',
    commonName: 'Free-Living Nitrogen-Fixing Soil Bacterium',
    category: 'Bacteria',
    ncbiTaxId: '354',
    ecosystems: ['soil'],
    morphology: 'Large ovoid rod that forms thick-walled dormant cysts',
    morphologyType: 'coccus',
    sizeRange: '1.5–2.0 × 2.0–4.0 µm',
    cellStructure:
      'Gram-negative cell producing extracellular alginate polysaccharide capsules and dormant desiccation-resistant cysts during nutrient stress.',
    habitat: 'Neutral to slightly alkaline aerated soils and plant rhizospheres.',
    metabolism:
      'Strictly aerobic chemoheterotroph capable of free-living nitrogen fixation using three distinct nitrogenase isoforms (Mo, V, and Fe-only).',
    oxygenRequirement: 'Obligate aerobe (respiratory protection shields nitrogenase)',
    optimalTempC: '25–30 °C',
    optimalPh: '7.0–7.8',
    ecologicalRole: 'Free-living diazotroph supplying bioavailable nitrogen without requiring root nodules.',
    ecologicalImportance:
      'Maintains nitrogen input in non-legume soils and exhibits one of the highest known cellular respiration rates to protect its oxygen-sensitive nitrogenase enzyme.',
    keyFacts: [
      'Contains multiple copies of its chromosome (polyploidy) during rapid growth.',
      'Forms protective cysts allowing long-term survival through soil drying cycles.',
      'Uses alternative vanadium or iron nitrogenases when molybdenum is scarce.',
    ],
    interactions: [
      'Consumes organic exudates released by plant roots and fungal decomposers.',
      'Contributes fixed ammonium into the shared rhizosphere nitrogen pool.',
      'Competes with heterotrophic soil bacteria for readily available sugars.',
    ],
    classification: {
      domain: 'Bacteria',
      phylum: 'Pseudomonadota',
      class: 'Gammaproteobacteria',
      order: 'Pseudomonadales',
      family: 'Pseudomonadaceae',
      genus: 'Azotobacter',
    },
    accentColor: '#5BA8B5',
    references: [
      {
        title: 'NCBI Taxonomy: Azotobacter vinelandii (txid:354)',
        source: 'NCBI Taxonomy Browser',
        url: 'https://www.ncbi.nlm.nih.gov/Taxonomy/Browser/wwwtax.cgi?id=354',
      },
      {
        title: 'Azotobacter vinelandii Nitrogen Fixation and Cyst Ecology',
        source: 'PubMed',
        url: 'https://pubmed.ncbi.nlm.nih.gov/?term=Azotobacter+vinelandii+nitrogen+fixation+respiratory+protection',
      },
    ],
  },
  {
    id: 'trichoderma-harzianum',
    scientificName: 'Trichoderma harzianum',
    commonName: 'Saprotrophic & Mycoparasitic Soil Fungus',
    category: 'Fungi',
    ncbiTaxId: '5544',
    ecosystems: ['soil'],
    morphology: 'Fast-growing septate mycelium with branched conidiophores bearing green spores',
    morphologyType: 'hypha',
    sizeRange: 'Conidia 2.5–3.5 µm diameter',
    cellStructure:
      'Eukaryotic filamentous ascomycete with chitin-glucan cell walls and prolific secretion of cellulases and chitinases.',
    habitat: 'Forest litter, compost, root surfaces, and temperate-to-tropical agricultural soils.',
    metabolism: 'Chemoheterotrophic saprotroph and facultative mycoparasite of other soil fungi.',
    oxygenRequirement: 'Aerobic',
    optimalTempC: '22–28 °C',
    optimalPh: '5.5–6.8',
    ecologicalRole: 'Cellulose decomposer and ecological antagonist suppressing competing fungal pathogens.',
    ecologicalImportance:
      'Recycles lignocellulosic plant matter while engaging in mycoparasitism and competition in the rhizosphere, contributing to natural soil disease suppression.',
    keyFacts: [
      'Recognizes target fungal hyphae via lectins, coils around them, and secretes cell-wall-degrading chitinases.',
      'Releases volatile organic compounds that can influence neighboring microbial and root signaling.',
      'Widely studied in sustainable soil biology and enzyme biotechnology.',
    ],
    interactions: [
      'Mycoparasitism against phytopathogenic fungi in the rhizosphere.',
      'Decomposes dead plant polymers alongside actinomycetes such as Streptomyces.',
      'Competes aggressively for spatial niches and iron via siderophores.',
    ],
    classification: {
      domain: 'Eukaryota',
      phylum: 'Ascomycota',
      class: 'Sordariomycetes',
      order: 'Hypocreales',
      family: 'Hypocreaceae',
      genus: 'Trichoderma',
    },
    accentColor: '#65DFBD',
    references: [
      {
        title: 'NCBI Taxonomy: Trichoderma harzianum (txid:5544)',
        source: 'NCBI Taxonomy Browser',
        url: 'https://www.ncbi.nlm.nih.gov/Taxonomy/Browser/wwwtax.cgi?id=5544',
      },
      {
        title: 'Trichoderma Mycoparasitism and Soil Ecology',
        source: 'PubMed',
        url: 'https://pubmed.ncbi.nlm.nih.gov/?term=Trichoderma+harzianum+mycoparasitism+soil',
      },
    ],
  },
  {
    id: 'saccharomyces-cerevisiae',
    scientificName: 'Saccharomyces cerevisiae',
    commonName: 'Budding Yeast',
    category: 'Fungi',
    ncbiTaxId: '4932',
    ecosystems: ['fermentation'],
    morphology: 'Ovoid unicellular fungus dividing asymmetrically by budding',
    morphologyType: 'yeast',
    sizeRange: '5–10 µm diameter',
    cellStructure:
      'Eukaryotic cell enclosed by a layered glucan, chitin, and mannoprotein wall; contains membrane-bound nucleus, mitochondria, and prominent central vacuole.',
    habitat: 'Sugar-rich fruit skins, floral nectar, tree exudates, baking doughs, and fermentation vessels.',
    metabolism:
      'Facultative anaerobe; executes aerobic respiration when O₂ and low glucose are present, or alcoholic fermentation (glucose → ethanol + CO₂) under anaerobic or high-glucose (Crabtree effect) conditions.',
    oxygenRequirement: 'Facultative anaerobe',
    optimalTempC: '25–30 °C',
    optimalPh: '4.0–5.5',
    ecologicalRole: 'Primary sugar fermenter driving ethanolic fermentation and CO₂ leavening.',
    ecologicalImportance:
      'Foundational organism of food biotechnology (bread, fermented beverages) and one of the most intensely studied eukaryotic model organisms in genetics and cell biology.',
    keyFacts: [
      'First eukaryotic genome completely sequenced (1996, ~12 Mb across 16 chromosomes).',
      'Exhibits the Crabtree effect: prioritizes rapid fermentation over respiration at high glucose concentrations.',
      'Acidifies and adds ethanol to its niche, inhibiting many competing spoilage bacteria.',
    ],
    interactions: [
      'Forms stable metabolic partnerships with lactic acid bacteria (e.g., maltose-cross-feeding in sourdough).',
      'Competes with wild yeasts and spoilage molds for fermentable hexose sugars.',
      'Produces ethanol and CO₂ that restructure the chemical environment of fermentation matrices.',
    ],
    classification: {
      domain: 'Eukaryota',
      phylum: 'Ascomycota',
      class: 'Saccharomycetes',
      order: 'Saccharomycetales',
      family: 'Saccharomycetaceae',
      genus: 'Saccharomyces',
    },
    accentColor: '#E9B872',
    references: [
      {
        title: 'NCBI Taxonomy: Saccharomyces cerevisiae (txid:4932)',
        source: 'NCBI Taxonomy Browser',
        url: 'https://www.ncbi.nlm.nih.gov/Taxonomy/Browser/wwwtax.cgi?id=4932',
      },
      {
        title: 'Saccharomyces cerevisiae Ecology and Fermentation Metabolism',
        source: 'PubMed',
        url: 'https://pubmed.ncbi.nlm.nih.gov/?term=Saccharomyces+cerevisiae+ecology+fermentation',
      },
    ],
  },
  {
    id: 'lactiplantibacillus-plantarum',
    scientificName: 'Lactiplantibacillus plantarum',
    commonName: 'Versatile Lactic Acid Bacterium',
    category: 'Bacteria',
    ncbiTaxId: '1590',
    ecosystems: ['fermentation'],
    morphology: 'Short straight rod occurring singly, in pairs, or short chains',
    morphologyType: 'rod',
    sizeRange: '0.9–1.2 × 3.0–8.0 µm',
    cellStructure:
      'Gram-positive, non-spore-forming cell with a thick peptidoglycan layer and acid-tolerant plasma membrane rich in cyclopropane fatty acids.',
    habitat: 'Fermenting vegetables, sourdough, dairy products, silage, and mucosal surfaces.',
    metabolism:
      'Facultatively heterofermentative lactic acid bacterium; converts hexoses to lactic acid and pentoses to lactic and acetic acids.',
    oxygenRequirement: 'Aerotolerant anaerobe',
    optimalTempC: '28–35 °C',
    optimalPh: '4.5–6.5',
    ecologicalRole: 'Acidifying fermenter lowering environmental pH to preserve substrates and shape succession.',
    ecologicalImportance:
      'Drives microbial succession in vegetable and grain fermentations; acid production suppresses pH-sensitive spoilage organisms while generating complex organic flavor profiles.',
    keyFacts: [
      'Formerly classified as Lactobacillus plantarum prior to the 2020 taxonomic revision.',
      'Carries one of the largest genomes among lactic acid bacteria (~3.3 Mb), reflecting ecological flexibility.',
      'Lacks a classic respiratory electron transport chain unless heme and menaquinone are supplied.',
    ],
    interactions: [
      'Coexists with yeasts like Saccharomyces cerevisiae and Kazachstania humilis in multi-species fermentations.',
      'Acidifies the substrate, creating an antagonistic barrier against neutrophilic bacteria.',
      'Contributes amino acids and organic acids used in secondary flavor reactions.',
    ],
    classification: {
      domain: 'Bacteria',
      phylum: 'Bacillota',
      class: 'Bacilli',
      order: 'Lactobacillales',
      family: 'Lactobacillaceae',
      genus: 'Lactiplantibacillus',
    },
    accentColor: '#65DFBD',
    references: [
      {
        title: 'NCBI Taxonomy: Lactiplantibacillus plantarum (txid:1590)',
        source: 'NCBI Taxonomy Browser',
        url: 'https://www.ncbi.nlm.nih.gov/Taxonomy/Browser/wwwtax.cgi?id=1590',
      },
      {
        title: 'Taxonomy and Ecology of Lactiplantibacillus plantarum',
        source: 'PubMed',
        url: 'https://pubmed.ncbi.nlm.nih.gov/?term=Lactiplantibacillus+plantarum+fermentation+ecology',
      },
    ],
  },
  {
    id: 'fructilactobacillus-sanfranciscensis',
    scientificName: 'Fructilactobacillus sanfranciscensis',
    commonName: 'Sourdough Lactic Acid Bacterium',
    category: 'Bacteria',
    ncbiTaxId: '1625',
    ecosystems: ['fermentation'],
    morphology: 'Slender Gram-positive rod',
    morphologyType: 'rod',
    sizeRange: '0.6–0.8 × 2.0–4.0 µm',
    cellStructure: 'Gram-positive, non-motile, non-spore-forming rod adapted to acidic cereal dough environments.',
    habitat: 'Traditional Type I sourdough starters worldwide.',
    metabolism:
      'Obligately heterofermentative; preferentially consumes maltose via maltose phosphorylase, releasing excess glucose back into the dough matrix.',
    oxygenRequirement: 'Aerotolerant / microaerophilic',
    optimalTempC: '25–30 °C',
    optimalPh: '4.0–5.5',
    ecologicalRole: 'Keystone bacterium in classic sourdough metabolic cross-feeding.',
    ecologicalImportance:
      'Maintains long-term stability of traditional sourdough ecosystems by pairing seamlessly with maltose-negative yeasts.',
    keyFacts: [
      'Forms a textbook mutualism with the yeast Kazachstania humilis.',
      'Releases free glucose from maltose cleavage without competing against maltose-negative yeasts.',
      'Produces both lactic acid and acetic acid, contributing signature tangy flavor notes.',
    ],
    interactions: [
      'Mutualism with Kazachstania humilis: supplies free glucose while receiving amino acids and peptides.',
      'Acidification suppresses acid-sensitive competing bacteria and wild molds.',
    ],
    classification: {
      domain: 'Bacteria',
      phylum: 'Bacillota',
      class: 'Bacilli',
      order: 'Lactobacillales',
      family: 'Lactobacillaceae',
      genus: 'Fructilactobacillus',
    },
    accentColor: '#A98AE8',
    references: [
      {
        title: 'NCBI Taxonomy: Fructilactobacillus sanfranciscensis (txid:1625)',
        source: 'NCBI Taxonomy Browser',
        url: 'https://www.ncbi.nlm.nih.gov/Taxonomy/Browser/wwwtax.cgi?id=1625',
      },
      {
        title: 'The Diversity and Function of Sourdough Starter Microbiomes (eLife, 2021)',
        source: 'PubMed (PMID: 33496265)',
        url: 'https://pubmed.ncbi.nlm.nih.gov/33496265/',
      },
    ],
  },
  {
    id: 'acetobacter-aceti',
    scientificName: 'Acetobacter aceti',
    commonName: 'Acetic Acid Bacterium',
    category: 'Bacteria',
    ncbiTaxId: '435',
    ecosystems: ['fermentation'],
    morphology: 'Ellipsoidal to rod-shaped cell occurring singly or in chains',
    morphologyType: 'rod',
    sizeRange: '0.6–0.8 × 1.0–4.0 µm',
    cellStructure:
      'Gram-negative rod equipped with membrane-bound alcohol and aldehyde dehydrogenases facing the periplasm for rapid ethanol oxidation.',
    habitat: 'Aerobic surfaces of fermenting fruits, vinegar vessels, and kombucha pellicles.',
    metabolism:
      'Obligately aerobic chemoorganotroph; oxidizes ethanol produced by yeasts into acetic acid (CH₃CH₂OH + O₂ → CH₃COOH + H₂O).',
    oxygenRequirement: 'Obligate aerobe',
    optimalTempC: '25–30 °C',
    optimalPh: '3.5–5.5',
    ecologicalRole: 'Secondary fermenter oxidizing yeast ethanol into acetic acid in oxygenated niches.',
    ecologicalImportance:
      'Completes two-stage aerobic/anaerobic fermentation ecosystems (e.g., vinegar production) and demonstrates sequential metabolic handoffs (commensal/syntrophic cascade).',
    keyFacts: [
      'Thrives at low pH values lethal to most neutrophilic bacteria.',
      'Requires direct oxygen contact at the air–liquid interface for rapid ethanol oxidation.',
      'Prevents toxic buildup of acetic acid in the cytoplasm using specialized efflux mechanisms.',
    ],
    interactions: [
      'Metabolic succession with Saccharomyces cerevisiae: depends on yeast-generated ethanol as its primary energy source.',
      'Forms oxygen-requiring biofilms at the surface of liquid fermentations.',
    ],
    classification: {
      domain: 'Bacteria',
      phylum: 'Pseudomonadota',
      class: 'Alphaproteobacteria',
      order: 'Rhodospirillales',
      family: 'Acetobacteraceae',
      genus: 'Acetobacter',
    },
    accentColor: '#5BA8B5',
    references: [
      {
        title: 'NCBI Taxonomy: Acetobacter aceti (txid:435)',
        source: 'NCBI Taxonomy Browser',
        url: 'https://www.ncbi.nlm.nih.gov/Taxonomy/Browser/wwwtax.cgi?id=435',
      },
      {
        title: 'Acetic Acid Bacteria Ecology in Food Fermentation',
        source: 'PubMed',
        url: 'https://pubmed.ncbi.nlm.nih.gov/?term=Acetobacter+aceti+ethanol+oxidation+fermentation',
      },
    ],
  },
  {
    id: 'methanobrevibacter-smithii',
    scientificName: 'Methanobrevibacter smithii',
    commonName: 'Hydrogenotrophic Methanogenic Archaeon',
    category: 'Archaea',
    ncbiTaxId: '2173',
    ecosystems: ['fermentation'],
    morphology: 'Short oval rod (coccobacillus) often forming pairs or short chains',
    morphologyType: 'archaeon',
    sizeRange: '0.6–0.7 × 1.0–1.5 µm',
    cellStructure:
      'Archaeal cell lacking peptidoglycan; cell wall composed of pseudomurein (pseudopeptidoglycan), plasma membrane built from ether-linked isoprenoid lipids.',
    habitat: 'Strictly anoxic environments including the human distal gut and anaerobic microbial consortia.',
    metabolism:
      'Hydrogenotrophic methanogen; reduces CO₂ using molecular hydrogen (4 H₂ + CO₂ → CH₄ + 2 H₂O) to conserve energy.',
    oxygenRequirement: 'Strict (obligate) anaerobe',
    optimalTempC: '35–39 °C',
    optimalPh: '6.5–7.5',
    ecologicalRole: 'Terminal hydrogen sink enabling efficient anaerobic syntrophy.',
    ecologicalImportance:
      'By keeping dissolved H₂ partial pressures extremely low, hydrogenotrophic archaea make upstream bacterial fermentation steps thermodynamically favorable—a textbook example of syntrophic cross-feeding.',
    keyFacts: [
      'Contains unique archaeal ether-linked membrane lipids resistant to harsh chemical gradients.',
      'Not a bacterium: belongs to Domain Archaea with transcription/translation machinery closer to eukaryotes.',
      'Consumes metabolic hydrogen waste produced by fermentative bacteria.',
    ],
    interactions: [
      'Syntrophy with H₂-producing fermentative bacteria (removes thermodynamic inhibition).',
      'Competes for hydrogen with acetogens and sulfate-reducing bacteria in anoxic ecosystems.',
    ],
    classification: {
      domain: 'Archaea',
      phylum: 'Methanobacteriota',
      class: 'Methanobacteria',
      order: 'Methanobacteriales',
      family: 'Methanobacteriaceae',
      genus: 'Methanobrevibacter',
    },
    accentColor: '#A98AE8',
    references: [
      {
        title: 'NCBI Taxonomy: Methanobrevibacter smithii (txid:2173)',
        source: 'NCBI Taxonomy Browser',
        url: 'https://www.ncbi.nlm.nih.gov/Taxonomy/Browser/wwwtax.cgi?id=2173',
      },
      {
        title: 'Methanobrevibacter smithii Syntrophy and Anaerobic Metabolism',
        source: 'PubMed',
        url: 'https://pubmed.ncbi.nlm.nih.gov/?term=Methanobrevibacter+smithii+syntrophy+hydrogen',
      },
    ],
  },
  {
    id: 'nitrosopumilus-maritimus',
    scientificName: 'Nitrosopumilus maritimus',
    commonName: 'Ammonia-Oxidizing Archaeon',
    category: 'Archaea',
    ncbiTaxId: '414083',
    ecosystems: ['freshwater', 'soil'],
    morphology: 'Tiny straight rod with S-layer protein coat',
    morphologyType: 'archaeon',
    sizeRange: '0.17–0.22 × 0.5–0.9 µm',
    cellStructure:
      'Extremely small archaeal cell encased in a crystalline surface protein S-layer with ether-linked crenarchaeol membrane lipids.',
    habitat: 'Oligotrophic marine and related low-ammonia aquatic habitats (representative of Thaumarchaeota/Nitrososphaerota found in soils and freshwaters).',
    metabolism:
      'Chemolithoautotroph; oxidizes ammonia (NH₃ → NO₂⁻) as its sole energy source and fixes CO₂ via the 3-hydroxypropionate/4-hydroxybutyrate cycle.',
    oxygenRequirement: 'Aerobic (can operate at very low O₂ concentrations)',
    optimalTempC: '20–28 °C',
    optimalPh: '7.0–7.8',
    ecologicalRole: 'Keystone nitrifying archaeon initiating global ammonia oxidation.',
    ecologicalImportance:
      'Demonstrates the massive ecological role of ammonia-oxidizing archaea (AOA) in global nitrogen cycling, especially under ultra-low nutrient concentrations where bacterial nitrifiers struggle.',
    keyFacts: [
      'One of the smallest free-living cellular organisms known (~1.6 Mb genome).',
      'Exhibits extraordinarily high substrate affinity for ammonia (nanomolar scale).',
      'Represents a phylum of archaea abundant across both oceans and terrestrial soils.',
    ],
    interactions: [
      'Supplies nitrite (NO₂⁻) to nitrite-oxidizing bacteria in two-step nitrification consortia.',
      'Competes with ammonia-oxidizing bacteria (e.g., Nitrosomonas) under low-ammonium conditions.',
    ],
    classification: {
      domain: 'Archaea',
      phylum: 'Nitrososphaerota',
      class: 'Nitrososphaeria',
      order: 'Nitrosopumilales',
      family: 'Nitrosopumilaceae',
      genus: 'Nitrosopumilus',
    },
    accentColor: '#65DFBD',
    references: [
      {
        title: 'NCBI Taxonomy: Nitrosopumilus maritimus (txid:414083)',
        source: 'NCBI Taxonomy Browser',
        url: 'https://www.ncbi.nlm.nih.gov/Taxonomy/Browser/wwwtax.cgi?id=414083',
      },
      {
        title: 'Ammonia-Oxidizing Archaea in Global Nitrogen Cycling',
        source: 'PubMed',
        url: 'https://pubmed.ncbi.nlm.nih.gov/?term=Nitrosopumilus+maritimus+ammonia+oxidation',
      },
    ],
  },
  {
    id: 'escherichia-phage-t4',
    scientificName: 'Escherichia virus T4',
    commonName: 'Bacteriophage T4',
    category: 'Viruses',
    ncbiTaxId: '10665',
    ecosystems: ['freshwater', 'soil'],
    morphology: 'Complex icosahedral head, contractile tail sheath, baseplate, and six tail fibers',
    morphologyType: 'phage',
    sizeRange: '~90 × 200 nm',
    cellStructure:
      'Acellular virion lacking ribosomes or independent metabolism; consists of a protein capsid enclosing ~169 kb double-stranded DNA genome, collar, contractile tail sheath, and receptor-binding fibers.',
    habitat: 'Wherever susceptible E. coli host populations persist, including aquatic and environmental reservoirs.',
    metabolism: 'Obligate intracellular parasite; completely dependent on host bacterial transcription, translation, and ATP.',
    oxygenRequirement: 'Not applicable (acellular; mirrors host)',
    optimalTempC: 'Mirrors host (~25–37 °C)',
    optimalPh: '6.0–8.0 (stability range)',
    ecologicalRole: 'Lytic viral regulator driving bacterial turnover and the "viral shunt".',
    ecologicalImportance:
      'Bacteriophages outnumber bacteria in most aquatic ecosystems and lyse host cells, recycling organic carbon and nutrients back into the dissolved pool rather than passing them up to higher grazers.',
    keyFacts: [
      'A foundational model organism of molecular biology (triplet genetic code, DNA replication studies).',
      'Uses long tail fibers to recognize host lipopolysaccharide/OmpC receptors before injecting DNA.',
      'Included strictly as an educational ecological model of lytic viral dynamics.',
    ],
    interactions: [
      'Obligate lytic parasitism on susceptible Escherichia coli host cells.',
      'Drives coevolution of bacterial defense systems (restriction-modification, CRISPR-Cas) and phage counter-defenses.',
      'Releases dissolved organic matter upon lysis that fuels neighboring heterotrophic bacteria.',
    ],
    classification: {
      domain: 'Viruses (Duplodnaviria)',
      phylum: 'Uroviricota',
      class: 'Caudoviricetes',
      order: 'Unassigned',
      family: 'Straboviridae',
      genus: 'Tequatrovirus',
    },
    accentColor: '#E8828A',
    references: [
      {
        title: 'NCBI Taxonomy: Escherichia phage T4 (txid:10665)',
        source: 'NCBI Taxonomy Browser',
        url: 'https://www.ncbi.nlm.nih.gov/Taxonomy/Browser/wwwtax.cgi?id=10665',
      },
      {
        title: 'Bacteriophage T4 Biology and the Aquatic Viral Shunt',
        source: 'PubMed',
        url: 'https://pubmed.ncbi.nlm.nih.gov/?term=bacteriophage+viral+shunt+microbial+ecology',
      },
    ],
  },
  {
    id: 'tobacco-mosaic-virus',
    scientificName: 'Tobacco mosaic virus',
    commonName: 'TMV (Plant RNA Virus)',
    category: 'Viruses',
    ncbiTaxId: '12242',
    ecosystems: ['soil'],
    morphology: 'Rigid helical rod-shaped capsid',
    morphologyType: 'rod-virus',
    sizeRange: '18 × 300 nm',
    cellStructure:
      'Acellular virion; single-stranded positive-sense RNA genome (~6.4 kb) spirally wrapped by ~2,130 identical coat protein subunits forming a hollow rigid cylinder.',
    habitat: 'Plant tissues and remarkably persistent on plant debris within soil matrices.',
    metabolism: 'Obligate intracellular parasite utilizing host plant ribosomes to translate replicase and movement proteins.',
    oxygenRequirement: 'Not applicable (acellular)',
    optimalTempC: 'Broad thermal stability in soil debris',
    optimalPh: 'Stable across moderate pH ranges',
    ecologicalRole: 'Historical model virus illustrating plant-soil viral persistence and self-assembly.',
    ecologicalImportance:
      'The very first virus ever discovered (Ivanovsky, 1892; Beijerinck, 1898) and the first to be crystallized (Stanley, 1935), establishing virology as a scientific discipline.',
    keyFacts: [
      'Demonstrates spontaneous self-assembly of capsid proteins around viral RNA in vitro.',
      'Can remain structurally intact in dried plant detritus and soil for extended periods.',
      'Used widely in nanobiology and structural virology education.',
    ],
    interactions: [
      'Obligate intracellular parasite of susceptible solanaceous and related host plants.',
      'Persists passively in soil organic debris between host growth cycles.',
    ],
    classification: {
      domain: 'Viruses (Riboviria)',
      phylum: 'Kitrinoviricota',
      class: 'Alsuviricetes',
      order: 'Martellivirales',
      family: 'Virgaviridae',
      genus: 'Tobamovirus',
    },
    accentColor: '#A98AE8',
    references: [
      {
        title: 'NCBI Taxonomy: Tobacco mosaic virus (txid:12242)',
        source: 'NCBI Taxonomy Browser',
        url: 'https://www.ncbi.nlm.nih.gov/Taxonomy/Browser/wwwtax.cgi?id=12242',
      },
      {
        title: 'Tobacco Mosaic Virus: A Classic Model in Virology',
        source: 'PubMed',
        url: 'https://pubmed.ncbi.nlm.nih.gov/?term=Tobacco+mosaic+virus+structure+history',
      },
    ],
  },
];

export const ORGANISM_CATEGORIES: OrganismCategory[] = [
  'Bacteria',
  'Fungi',
  'Algae',
  'Protozoa',
  'Archaea',
  'Viruses',
];

export function getOrganismById(id: string): OrganismProfile | undefined {
  return ORGANISMS.find((o) => o.id === id);
}

export function getOrganismsByEcosystem(ecosystemId: 'freshwater' | 'soil' | 'fermentation'): OrganismProfile[] {
  return ORGANISMS.filter((o) => o.ecosystems.includes(ecosystemId));
}
