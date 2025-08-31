export interface CartItem {
  id: string;
  name: string;
  amount: number;
  price: number;
}

export type Cart = Record<string, CartItem>;