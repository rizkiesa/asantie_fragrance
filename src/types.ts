export type AromaCategory = "Floral" | "Woody" | "Fresh" | "Oriental" | "Citrus";
export type Gender = "Pria" | "Wanita" | "Unisex";

export interface Review {
  id: string;
  user: string;
  rating: number;
  comment: string;
  date: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  longDescription: string;
  price: number;
  image: string;
  category: AromaCategory;
  gender: Gender;
  collection: string;
  ingredients: string[];
  notes: {
    top: string;
    middle: string;
    base: string;
  };
  reviews: Review[];
}
