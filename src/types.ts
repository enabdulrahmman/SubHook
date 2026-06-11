export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  category: string;
  icon: string;
  priceLabel: string;
  features: string[];
  isPopular?: boolean;
  isSpecial?: boolean;
  aiSpecific?: boolean;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  description: string;
}

export interface InquiryItem {
  service: ServiceItem;
  quantity: number;
  duration: '1month' | '3months' | '12months';
  customNotes?: string;
}
