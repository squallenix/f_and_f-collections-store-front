import type { PackagingType, StockStatus } from "./types";

export const PACKAGING_LABELS: Record<
  PackagingType,
  { en: string; bn: string }
> = {
  AIRTIGHT_PET_JAR: {
    en: "Food-Grade Sealed Plastic Jar",
    bn: "খাদ্য-উপযোগী প্লাস্টিক কন্টেইনার",
  },
  OIL_HONEY_BOTTLE: {
    en: "Oil / Honey Bottle",
    bn: "তেল / মধুর বোতল",
  },
  STANDUP_POUCH: {
    en: "Standup Pouch",
    bn: "স্ট্যান্ডআপ পাউচ",
  },
  FRUIT_BOX_CRATE: {
    en: "Fruit Box / Crate",
    bn: "ফলের বক্স / ক্রেট",
  },
};

export const STOCK_LABELS: Record<StockStatus, string> = {
  IN_STOCK: "In Stock",
  LOW_STOCK: "Low Stock",
  OUT_OF_STOCK: "Out of Stock",
};

export const STOCK_LABELS_BN: Record<StockStatus, string> = {
  IN_STOCK: "স্টকে আছে",
  LOW_STOCK: "স্টক কম",
  OUT_OF_STOCK: "স্টক নেই",
};
