export const visuals = {
  main: '/photography/curved-facade.webp',
  lobby: '/photography/atrium-interior.webp',
  structure: '/photography/concrete-frame.webp',
  auditorium: '/photography/concert-hall.webp',
  courtyard: '/photography/brick-arcade.webp',
  gallery: '/photography/concrete-lobby.webp',
  construction: '/photography/slab-crew.webp',
  stage: '/photography/concert-hall.webp',
  civic: '/photography/curved-facade.webp',
  light: '/photography/atrium-interior.webp',
  concrete: '/photography/slab-crew.webp',
  hall: '/photography/concert-hall.webp',
  evening: '/photography/lit-entrance.webp',
  interior: '/photography/timber-screen.webp',
  rebar: '/photography/reinforcing-bars.webp',
  sound: '/photography/studio-desk.webp',
  stone: '/photography/stone-stairs.webp',
  foundation: '/photography/footings.webp',
  timber: '/photography/timber-screen.webp',
  ceiling: '/photography/timber-ceiling.webp',
  floor: '/photography/power-trowel.webp',
  craft: '/photography/wood-chisel.webp',
  infrastructure: '/photography/viaduct.webp',
  hospital: '/photography/hospital-corridor.webp',
  mall: '/photography/shopping-atrium.webp',
  showroom: '/photography/vehicle-showroom.webp',
  housing: '/photography/apartments.webp',
  industry: '/photography/factory-hall.webp',
} as const;
export const navLinks = [
  {href:'/',label:'Home'},
  {href:'/about',label:'About'},
  {href:'/services',label:'Services'},
  {href:'/work',label:'Our Work'},
  {href:'/contact',label:'Contact'},
];
export type OrganisationCredit = {name: string; src?: string};

const partnerLogos = {
  lt: '/partners/lt.png',
  tata: '/partners/tata.png',
  sahara: '/partners/sahara.png',
  espn: '/partners/espn.png',
  honda: '/partners/honda.png',
  fortis: '/partners/fortis.png',
  sgrh: '/partners/sgrh.png',
  motherson: '/partners/motherson.png',
};

export const clientMarks = [
  {name: 'Larsen & Toubro', src: partnerLogos.lt, aspect: 'wide'},
  {name: 'Tata Projects', src: partnerLogos.tata, aspect: 'wide'},
  {name: 'Sahara India', src: partnerLogos.sahara, aspect: 'tall'},
  {name: 'ESPN', src: partnerLogos.espn, aspect: 'wide'},
  {name: 'Honda', src: partnerLogos.honda, aspect: 'wide'},
  {name: 'Fortis', src: partnerLogos.fortis, aspect: 'wide'},
  {name: 'Sir Ganga Ram Hospital', src: partnerLogos.sgrh, aspect: 'wide'},
  {name: 'Motherson', src: partnerLogos.motherson, aspect: 'wide'},
];

export const homepageOrganisations: OrganisationCredit[] = [
  {name: 'Embassy of Spain'},
  {name: 'Canadian High Commission'},
  {name: 'Sahara India Parivar', src: partnerLogos.sahara},
  {name: 'ESPN Sports TV Network', src: partnerLogos.espn},
  {name: 'Ring Road Honda', src: partnerLogos.honda},
  {name: 'Fortis Hospital', src: partnerLogos.fortis},
  {name: 'Sir Ganga Ram Hospital', src: partnerLogos.sgrh},
  {name: 'Motherson Sumi Systems', src: partnerLogos.motherson},
];
export const sectorVisuals: Record<string, string> = {
  industries: visuals.industry,
  embassies: visuals.gallery,
  hospitals: visuals.hospital,
  malls: visuals.mall,
  studios: visuals.sound,
  education: visuals.courtyard,
  housing: visuals.housing,
  showrooms: visuals.showroom,
  institutions: visuals.hall,
  public: visuals.evening,
};
