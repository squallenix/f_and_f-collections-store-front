export type PackagingType =
  | "AIRTIGHT_PET_JAR"
  | "OIL_HONEY_BOTTLE"
  | "STANDUP_POUCH"
  | "FRUIT_BOX_CRATE";

export type StockStatus = "IN_STOCK" | "LOW_STOCK" | "OUT_OF_STOCK";

export type BadgeText =
  | "100% PURE"
  | "FRESH BATCH"
  | "AROMATIC"
  | "FRESHLY GROUND";

export type SourcePlacement =
  | "HEADER"
  | "HERO"
  | "PRODUCT_CARD"
  | "STICKY_MOBILE_BAR"
  | "FOOTER";

export type DeviceType = "mobile" | "desktop";

export interface PublicProduct {
  id: string;
  slug: string;
  nameEn: string;
  nameBn: string;
  shortDescription: string;
  badgeText: BadgeText;
  packagingType: PackagingType;
  availableVolumes: string[];
  imageUrl: string;
  stockStatus: StockStatus;
  displayOrder: number;
}

export interface PublicBanner {
  slotNumber: number;
  titleEn: string;
  subtitleBn: string;
  imageUrl: string;
  ctaText: string;
}

export interface PublicContact {
  label: string;
  phoneLocal: string;
  phoneE164: string;
}

export interface StorefrontPayload {
  products: PublicProduct[];
  banners: PublicBanner[];
  primaryContact: PublicContact | null;
  generatedAt: string;
}
