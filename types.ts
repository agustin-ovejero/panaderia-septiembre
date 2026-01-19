
export interface Product {
  id: number;
  name: string;
  category: 'Panes' | 'Confitería' | 'Facturas' | 'Salado' | 'SÁNDWICHES' | 'DULCES' | 'POSTRES' | 'TARTAS';
  description: string;
  price: number;
  image: string;
}

export interface Review {
  id: number;
  author: string;
  rating: number;
  comment: string;
  date: string;
}

export interface CartItem extends Product {
  quantity: number;
}
