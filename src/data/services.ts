import rawServices from './services.json';

export type HomeServiceTileId = 'saas' | 'ai' | 'api' | 'web' | 'integ' | 'cms' | 'cta';
export type HomeServiceSlot = 'a1' | 'a2' | 'b1' | 'b2' | 'b3' | 'c1' | 'c2';

export type HomeServiceTile = {
  id: HomeServiceTileId;
  slot: HomeServiceSlot;
  size: 'tall' | 'short';
  title: string;
  text: string;
  isCta?: boolean;
};

export type ServiceItem = {
  id: string;
  title: string;
  description: string;
  proof: string[];
  stack: string[];
};

export type ServiceGroup = {
  id: string;
  title: string;
  tagline: string;
  homeTile: HomeServiceTileId;
  contactOption: string;
  services: ServiceItem[];
};

export type ServicesPageMeta = {
  eyebrow: string;
  heading: string;
  intro: string;
  closingHeading: string;
  closingText: string;
};

type RawServicesFile = {
  page: ServicesPageMeta;
  contactOptions: string[];
  homeTiles: HomeServiceTile[];
  groups: ServiceGroup[];
};

const data = rawServices as RawServicesFile;

export function getServicePageMeta(): ServicesPageMeta {
  return data.page;
}

export function getContactOptions(): string[] {
  return data.contactOptions ?? [];
}

export function getHomeServiceTiles(): HomeServiceTile[] {
  return data.homeTiles ?? [];
}

export function getServiceGroups(): ServiceGroup[] {
  return data.groups ?? [];
}

export function getServiceGroupById(id: string): ServiceGroup | undefined {
  return (data.groups ?? []).find((g) => g.id === id || g.homeTile === id);
}
