import type { ImageMetadata } from 'astro';

interface PhotoImport {
  default: ImageMetadata;
}

export type PhotoImports = Record<string, () => Promise<PhotoImport>>;

export const photoCollections = {
  engaged: import.meta.glob<PhotoImport>('@/assets/engaged/*'),
  booth: import.meta.glob<PhotoImport>('@/assets/booth/*'),
  gettingReady: import.meta.glob<PhotoImport>('@/assets/getting-ready/*'),
  firstLook: import.meta.glob<PhotoImport>('@/assets/first-look/*'),
  ceremony: import.meta.glob<PhotoImport>('@/assets/ceremony/*'),
  cocktailHour: import.meta.glob<PhotoImport>('@/assets/cocktail-hour/*'),
  reception: import.meta.glob<PhotoImport>('@/assets/reception/*'),
  afterParty: import.meta.glob<PhotoImport>('@/assets/after-party/*'),
};
