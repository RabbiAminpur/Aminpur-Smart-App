
export type Category = 'education' | 'places' | 'union' | 'services';

export interface PlaceItem {
  id: string;
  name: string;
  type: string;
  category: Category;
  rating: number;
  distance: string;
  image: string;
  address: string;
  description: string;
  phone?: string;
  gallery: string[];
  coordinates: {
    lat: number;
    lng: number;
  };
}

export type AppScreen = 'home' | 'category' | 'detail';
