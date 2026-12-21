export type ResearchCategory =
  | 'Environmental Microbiology'
  | 'Microbial Ecology'
  | 'Evolutionary Microbiology'
  | 'Fermentation & Biotechnology'
  | 'Cell Biology';

export interface ResearchEntry {
  id: string;
  title: string;
  authors: string;
  journal: string;
  year: number;
  category: ResearchCategory;
  summary: string;
  significance: string;
  doi: string;
  pmid?: string;
  sourceUrl: string;
  keyTakeaways: string[];
}

export const RESEARCH_DISCOVERIES: ResearchEntry[] = [
  {
    id: 'nitroplast-2024',
    title: 'Nitrogen-fixing organelle in a marine alga ("The Nitroplast")',
    authors: 'Coale, T. H., Zehr, J. P., et al.',
    journal: 'Science',
    year: 2024,
    category: 'Evolutionary Microbiology',
    summary:
      'Researchers demonstrated that the marine cyanobacterial endosymbiont UCYN-A inside the microalga Braarudosphaera bigelowii has crossed the evolutionary threshold into a true cellular organelle—the nitroplast—that fixes atmospheric nitrogen (N₂) for its host.',
    significance:
      'Represents a rare documented instance of primary endosymbiosis evolving into a protein-importing organelle alongside mitochondria and chloroplasts, reshaping textbook boundaries between symbiosis and organelles.',
    doi: '10.1126/science.adk1075',
    pmid: '38603509',
    sourceUrl: 'https://pubmed.ncbi.nlm.nih.gov/38603509/',
    keyTakeaways: [
      'UCYN-A divides synchronously with the host algal cell.',
      'Imports host-encoded proteins required for nitrogen fixation and metabolism.',
      'Illustrates the evolutionary continuum between ecological mutualism and integrated organelles.',
    ],
  },
  {
    id: 'soil-drought-voc-2023',
    title: 'Drought re-routes soil microbial carbon metabolism towards emission of volatile metabolites',
    authors: 'Honeker, L. K., Pugliese, G., Ingrisch, J., Fudyma, J. D., et al.',
    journal: 'Nature Microbiology',
    year: 2023,
    category: 'Environmental Microbiology',
    summary:
      'Using position-specific ¹³C-pyruvate tracing and multi-omics inside an enclosed tropical rainforest mesocosm, investigators found that drought lowered overall microbial respiration while re-routing carbon loss toward volatile organic compounds such as acetate and acetone.',
    significance:
      'Reveals that environmental stressors do not simply slow soil microbes down—they reorganize central metabolic pathways, altering how terrestrial carbon flows back to the atmosphere.',
    doi: '10.1038/s41564-023-01432-9',
    pmid: '37524975',
    sourceUrl: 'https://pubmed.ncbi.nlm.nih.gov/37524975/',
    keyTakeaways: [
      'Central carbon metabolism efficiency shifted under water deficit.',
      'Volatile organic compound fluxes increased even as CO₂ efflux dropped.',
      'Demonstrates the power of pairing isotope tracing with multi-omics ecology.',
    ],
  },
  {
    id: 'terrestrial-long-read-2025',
    title: 'Genome-resolved long-read sequencing expands known microbial diversity across terrestrial habitats',
    authors: 'Sereika, M., Mussig, A. J., Jiang, C., Albertsen, M., et al.',
    journal: 'Nature Microbiology',
    year: 2025,
    category: 'Microbial Ecology',
    summary:
      'Long-read metagenomic sequencing recovered high-quality genomes across previously under-sampled terrestrial microbial lineages, sharply expanding the genomic catalog of uncultured soil "microbial dark matter".',
    significance:
      'Most soil microorganisms resist standard cultivation; genome-resolved long reads allow ecologists to infer ecological traits and metabolic capabilities directly from natural habitats.',
    doi: '10.1038/s41564-025-02062-z',
    sourceUrl: 'https://doi.org/10.1038/s41564-025-02062-z',
    keyTakeaways: [
      'Substantially increases recovery of near-complete genomes from complex soils.',
      'Bridges the gap between DNA surveys and functional microbial ecology.',
      'Supports conservation and biogeochemical modeling of terrestrial ecosystems.',
    ],
  },
  {
    id: 'lokiarchaeum-actin-2023',
    title: 'Actin cytoskeleton and complex cell architecture in an Asgard archaeon',
    authors: 'Rodrigues-Oliveira, T., Wollweber, F., Pilhofer, M., Schleper, C., et al.',
    journal: 'Nature',
    year: 2023,
    category: 'Evolutionary Microbiology',
    summary:
      'Cryo-electron tomography revealed an intricate actin cytoskeleton and elaborate membrane protrusions inside the cultured Asgard archaeon Candidatus Lokiarchaeum ossiferum.',
    significance:
      'Provides direct structural evidence connecting prokaryotic archaeal architecture to the evolutionary origins of complex eukaryotic cells.',
    doi: '10.1038/s41586-022-05550-y',
    sourceUrl: 'https://doi.org/10.1038/s41586-022-05550-y',
    keyTakeaways: [
      'Demonstrates eukaryote-like actin filaments inside a living archaeon.',
      'Supports models in which complex archaeal hosts partnered with bacterial endosymbionts.',
      'Expands structural appreciation of Domain Archaea.',
    ],
  },
  {
    id: 'thiomargarita-magnifica-2022',
    title: 'A centimeter-long bacterium with DNA contained in metabolically active, membrane-bound organelles',
    authors: 'Volland, J.-M., Gonzalez-Rizzo, S., Gros, O., et al.',
    journal: 'Science',
    year: 2022,
    category: 'Cell Biology',
    summary:
      'Described Thiomargarita magnifica, a giant sulfur-oxidizing bacterium visible to the naked eye whose DNA and ribosomes reside inside membrane-bound compartments termed pepins.',
    significance:
      'Challenges the conventional view that bacteria are strictly microscopic and uniformly uncompartmentalized, broadening the known upper limits of prokaryotic cell size and organization.',
    doi: '10.1126/science.abb3634',
    pmid: '35737788',
    sourceUrl: 'https://pubmed.ncbi.nlm.nih.gov/35737788/',
    keyTakeaways: [
      'Reaches centimeter-scale filament lengths in marine mangrove sediments.',
      'Contains genome copies compartmentalized inside membrane-bound pepins.',
      'Highlights the extraordinary morphological diversity across bacteria.',
    ],
  },
  {
    id: 'sourdough-microbiome-2021',
    title: 'The diversity and function of sourdough starter microbiomes',
    authors: 'Landis, E. A., Oliverio, A. M., Wolfe, B. E., Fierer, N., et al.',
    journal: 'eLife',
    year: 2021,
    category: 'Fermentation & Biotechnology',
    summary:
      'Surveyed 500 sourdough starters worldwide to uncover repeatable patterns of yeast and lactic acid bacteria co-occurrence, revealing how acetic acid bacteria and metabolic interactions shape aroma and leavening.',
    significance:
      'Demonstrates that accessible food fermentations act as powerful, reproducible model ecosystems for discovering universal rules of microbial community assembly.',
    doi: '10.7554/eLife.61644',
    pmid: '33496265',
    sourceUrl: 'https://pubmed.ncbi.nlm.nih.gov/33496265/',
    keyTakeaways: [
      'Identifies strong co-occurrence and competitive exclusion patterns among yeasts and LAB.',
      'Shows acetic acid bacteria strongly influence acidification and aromatic profiles.',
      'Establishes fermentation starters as open model systems for ecology education.',
    ],
  },
];

export const RESEARCH_CATEGORIES: ResearchCategory[] = [
  'Environmental Microbiology',
  'Microbial Ecology',
  'Evolutionary Microbiology',
  'Fermentation & Biotechnology',
  'Cell Biology',
];
