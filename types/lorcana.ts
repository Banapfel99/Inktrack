// Lorcana API Types

export interface LorcanaCard {
  id: string;
  name: string;
  version?: string;
  type: string;
  classifications?: string[];
  ink_cost?: number;
  inkwell?: boolean;
  strength?: number;
  willpower?: number;
  lore?: number;
  rarity: string;
  ink: string;
  flavor_text?: string;
  card_text?: string;
  abilities?: Array<{
    name: string;
    text: string;
  }>;
  set_name: string;
  set_number: number;
  artist: string;
  // Multiple possible image field names from different API versions
  image?: string;
  Image?: string;
  images?: {
    small?: string;
    medium?: string;
    large?: string;
  };
  imageUrl?: string;
  card_images?: Array<{
    image_url?: string;
  }>;
}

export interface DeckCard {
  cardId: string;
  quantity: number;
}

export interface Deck {
  id: string;
  name: string;
  description?: string;
  isPublic: boolean;
  userId: string;
  cards: DeckCard[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Collection {
  id: string;
  name: string;
  userId: string;
  cards: CollectionCard[];
  createdAt: Date;
  updatedAt: Date;
}

export interface CollectionCard {
  id: string;
  cardId: string;
  quantity: number;
  condition: "MINT" | "NEAR_MINT" | "EXCELLENT" | "GOOD" | "LIGHT_PLAYED" | "PLAYED" | "POOR";
  isFoil: boolean;
}
