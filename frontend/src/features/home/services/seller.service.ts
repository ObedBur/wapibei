import { api } from '@/lib/axios';
import { FEATURED_STORES } from '@/features/home/data/stores';

export interface HomeSeller {
  id: string;
  boutiqueName: string;
  trustScore: number;
  isVerified: boolean;
  avatarUrl?: string;
  productPreviews: string[];
  productCount?: number;
  salesCount?: number;
  isOnline?: boolean;
  lastSeenAt?: string | null;
}

// Backward-compatible alias used across older UI modules
export type Seller = HomeSeller;

const MOCK_SELLER_DETAILS: Record<string, any> = {
  '1': {
    id: '1',
    boutiqueName: 'Kivu Tech — Électronique & Énergie Solaire',
    fullName: 'Kivu Tech',
    city: 'Goma',
    address: 'Galerie Horizon, Rez-de-chaussée, Porte 12 • Avenue Commerciale, Birere, Goma',
    isVerified: true,
    trustScore: 98,
    phone: '+243 990 000 000',
    whatsappNumber: '243990000000',
    isFollowed: false,
    products: [],
  },
  'kivu-tech': {
    id: 'kivu-tech',
    boutiqueName: 'Kivu Tech — Électronique & Énergie Solaire',
    fullName: 'Kivu Tech',
    city: 'Goma',
    address: 'Galerie Horizon, Rez-de-chaussée, Porte 12 • Avenue Commerciale, Birere, Goma',
    isVerified: true,
    trustScore: 98,
    phone: '+243 990 000 000',
    whatsappNumber: '243990000000',
    isFollowed: false,
    products: [],
  },
  '2': {
    id: '2',
    boutiqueName: 'Quincaillerie Alpha — Construction & Outillage',
    fullName: 'Quincaillerie Alpha',
    city: 'Birere, Goma',
    address: 'Avenue Bunia, Quartier Birere, Goma',
    isVerified: true,
    trustScore: 94,
    phone: '+243 991 222 333',
    whatsappNumber: '243991222333',
    isFollowed: false,
    products: [],
  },
  '3': {
    id: '3',
    boutiqueName: 'Ets Maman Sifa — Alimentation & Vivres Frais',
    fullName: 'Ets Maman Sifa',
    city: 'Virunga, Goma',
    address: 'Marché Virunga, Stand B-14, Goma',
    isVerified: true,
    trustScore: 96,
    phone: '+243 992 444 555',
    whatsappNumber: '243992444555',
    isFollowed: false,
    products: [],
  },
  '4': {
    id: '4',
    boutiqueName: 'Style Goma 243 — Mode & Chaussures',
    fullName: 'Style Goma 243',
    city: 'Katindo, Goma',
    address: 'Boulevard Kanyamuhanga, Katindo, Goma',
    isVerified: false,
    trustScore: 92,
    phone: '+243 993 666 777',
    whatsappNumber: '243993666777',
    isFollowed: false,
    products: [],
  },
};

export function getMockActiveSellers(): HomeSeller[] {
  return FEATURED_STORES.map((store) => ({
    id: String(store.id),
    boutiqueName: store.name,
    trustScore: Math.round(store.rating * 20),
    isVerified: store.verified,
    avatarUrl: store.avatar,
    productPreviews: store.previews.map((p) => p.image),
    productCount: 12,
    salesCount: store.reviews,
    isOnline: true,
  }));
}

export function getMockSellerById(id: string): any {
  return (
    MOCK_SELLER_DETAILS[id] || {
      ...MOCK_SELLER_DETAILS['kivu-tech'],
      id,
    }
  );
}

export async function getActiveSellers(): Promise<HomeSeller[]> {
  try {
    const response = await api.get<{ success: boolean; data: HomeSeller[] }>('/sellers');
    if (Array.isArray(response.data?.data) && response.data.data.length > 0) {
      return response.data.data;
    }
  } catch (error) {
    console.warn('Fallback vers les boutiques mock locales:', error);
  }

  return getMockActiveSellers();
}

export async function getSellerById(id: string): Promise<any> {
  try {
    const response = await api.get(`/sellers/${id}`);
    if (response.data) {
      return response.data;
    }
  } catch (error) {
    console.warn(`Fallback mock pour le vendeur ${id}:`, error);
  }

  return getMockSellerById(id);
}

export async function toggleFollowVendor(id: string): Promise<{ followed: boolean } | null> {
  try {
    const response = await api.post(`/sellers/${id}/follow`);
    return response.data;
  } catch (error) {
    console.error('Error toggling follow:', error);
    return null;
  }
}
