export type UserRole = 'consumer' | 'pharmacy' | 'rider';

export interface User {
  _id: string;
  name: string;
  email: string;
  phone: string;
  avatar?: string;
  role: UserRole;
  deliveryAddress: string;
  deliveryCoordinates: {
    lat: number;
    lng: number;
  };
  createdAt: string;
}

export interface Pharmacy {
  _id: string;
  name: string;
  address: string;
  lga: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  isApproved: boolean;
  isOpen: boolean;
  rating: number;
  distanceKm?: number;
  image?: string;
}

export interface Drug {
  _id: string;
  pharmacyId: string;
  pharmacyName?: string;
  name: string;
  category: 'OTC' | 'Antibiotics' | 'Pain Relief' | 'Vitamins' | 'Malaria' | 'Diabetes' | 'Prescription Only';
  nafdacNumber: string;
  price: number; // in Naira ₦
  stockQuantity: number;
  image: string;
  isNafdacVerified: boolean;
  isAvailable: boolean;
  description?: string;
  usageInstructions?: string;
  sideEffects?: string;
}

export interface CartItem {
  drug: Drug;
  pharmacy: Pharmacy;
  quantity: number;
}

export type OrderStatus = 'confirmed' | 'preparing' | 'picked_up' | 'delivered';

export interface OrderItem {
  drugId: string;
  name: string;
  price: number;
  quantity: number;
  image?: string;
}

export interface Order {
  _id: string;
  consumerId: string;
  pharmacyId: string;
  pharmacyName: string;
  riderId: string;
  riderName: string;
  riderPhone: string;
  riderVehicle: string;
  items: OrderItem[];
  status: OrderStatus;
  deliveryAddress: string;
  deliveryCoordinates: {
    lat: number;
    lng: number;
  };
  pharmacyCoordinates: {
    lat: number;
    lng: number;
  };
  riderCoordinates: {
    lat: number;
    lng: number;
  };
  deliveryFee: number;
  subtotal: number;
  total: number;
  paymentMethod: 'paystack' | 'delivery';
  paymentStatus: 'paid' | 'pending';
  estimatedArrivalMinutes: number;
  progressStep: number; // 0: confirmed, 1: preparing, 2: picked_up, 3: delivered
  createdAt: string;
}

export interface DrugInteractionRequest {
  currentMedications: string[];
  newDrug: string;
}

export interface DrugInteraction {
  drugs: string[];
  effect: string;
}

export interface DrugInteractionResponse {
  safe: boolean;
  severity: 'none' | 'mild' | 'moderate' | 'severe';
  interactions: DrugInteraction[];
  recommendation: string;
}
