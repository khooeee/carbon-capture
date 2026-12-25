export interface Source {
  title: string
  year: number
  url: string
}

export const sources: Record<string, Source> = {
  netlSolvent: {
    title: 'NETL, Direct Air Capture Case Studies: Solvent System',
    year: 2022,
    url: 'https://netl.doe.gov/projects/files/DirectAirCaptureCaseStudiesSolventSystem_083122.pdf',
  },
  netlSorbent: {
    title: 'NETL, Direct Air Capture Case Studies: Sorbent System',
    year: 2022,
    url: 'https://www.netl.doe.gov/projects/files/DirectAirCaptureCaseStudiesSorbentSystem_070822.pdf',
  },
  young: {
    title: 'Young et al., The cost of direct air capture and storage (One Earth) and its supplement',
    year: 2023,
    url: 'https://www.osti.gov/pages/servlets/purl/2424630',
  },
  keith: {
    title: 'Keith et al., A Process for Capturing CO2 from the Atmosphere (Joule), abstract',
    year: 2018,
    url: 'https://www.belfercenter.org/publication/process-capturing-co2-atmosphere',
  },
  beerling: {
    title: 'Beerling et al., Large-scale CO2 removal via enhanced rock weathering with croplands (Nature) and its supplement',
    year: 2020,
    url: 'https://eprints.whiterose.ac.uk/id/eprint/163140/',
  },
  cornBelt: {
    title: 'Beerling et al., Enhanced weathering in the US Corn Belt (PNAS)',
    year: 2024,
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10907306/',
  },
  grinding: {
    title: 'Geospatial assessment of the cost and energy demand of feedstock grinding for enhanced rock weathering (Frontiers in Climate)',
    year: 2024,
    url: 'https://www.frontiersin.org/journals/climate/articles/10.3389/fclim.2024.1380651/full',
  },
  europe: {
    title: 'Exploring carbon dioxide removal strategies to help decarbonise Europe (arXiv)',
    year: 2026,
    url: 'https://arxiv.org/abs/2603.25663',
  },
  cpi: {
    title: 'Minneapolis Fed, Consumer Price Index table',
    year: 2025,
    url: 'https://www.minneapolisfed.org/about-us/monetary-policy/inflation-calculator/consumer-price-index-1913-',
  },
}
