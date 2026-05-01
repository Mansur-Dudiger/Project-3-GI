export type Locale = 'ru' | 'en' | 'ar' | 'tr';

export interface LocalizedString {
  ru: string;
  en: string;
  ar: string;
  tr: string;
}

export type BjjSize = 'A0' | 'A1' | 'A2' | 'A3' | 'A4';
export type CollectionType = 'caucasus' | 'turkey' | 'gulf';

export interface ProductSize {
  size: BjjSize;
  stock: number;
}

export interface Product {
  id: string;
  sku: string;
  title: LocalizedString;
  description: LocalizedString;
  basePriceUsd: number;
  collection: CollectionType;
  color: string;
  gsm: number; // Плотность ткани (Fabric weight), например 450
  sizes: ProductSize[];
  images: string[];
  estimatedDeliveryDate?: string; // Обязательно для предзаказа
  isPreOrder: boolean;
}
