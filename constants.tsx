
import { Product, Review } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'Pan de Campo Artesanal',
    category: 'Panes',
    description: 'Corteza crujiente y miga esponjosa, horneado diariamente.',
    price: 1200,
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 2,
    name: 'Medialunas de Manteca',
    category: 'Facturas',
    description: 'Hojaldradas, con el almíbar secreto de la casa.',
    price: 800,
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 3,
    name: 'Sándwiches de Miga Especiales',
    category: 'Salado',
    description: 'Triple jamón y queso seleccionados con pan casero.',
    price: 3500,
    image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 4,
    name: 'Torta Selva Negra',
    category: 'Confitería',
    description: 'Bizcochuelo de chocolate, crema chantilly y cerezas.',
    price: 4500,
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 5,
    name: 'Tarta de Frutos Rojos',
    category: 'TARTAS',
    description: 'Base de masa quebrada, crema pastelera suave y selección de frutos del bosque.',
    price: 5200,
    image: 'https://images.unsplash.com/photo-1519915028121-7d3463d20b13?auto=format&fit=crop&q=80&w=800'
  }
];

export const REVIEWS: Review[] = [
  {
    id: 1,
    author: 'María González',
    rating: 5,
    comment: 'La mejor panadería de la zona. Las medialunas son de otro mundo.',
    date: 'Hace 2 días'
  },
  {
    id: 2,
    author: 'Roberto Sánchez',
    rating: 5,
    comment: 'Calidad constante y excelente atención. El pan de campo es increíble.',
    date: 'Hace 1 semana'
  }
];
