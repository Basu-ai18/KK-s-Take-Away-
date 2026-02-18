
import { FoodCategory, MenuItem } from './types';

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'b1',
    name: 'The KK Special Burger',
    description: 'Double flame-grilled patty, molten cheese, house secret sauce.',
    price: 180,
    category: FoodCategory.BURGERS,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=400',
    badge: 'Best Seller'
  },
  {
    id: 'b2',
    name: 'Spicy Zinger',
    description: 'Crispy fried chicken, jalapeños, spicy mayo, iceberg lettuce.',
    price: 150,
    category: FoodCategory.BURGERS,
    image: 'https://images.unsplash.com/photo-1513185158878-8d8c196b8962?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'p1',
    name: 'Paneer Tikka Pizza',
    description: 'Tandoori paneer, capsicum, red onion, premium mozzarella.',
    price: 240,
    category: FoodCategory.PIZZA,
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=400',
    badge: 'Popular'
  },
  {
    id: 'p2',
    name: 'Smoky BBQ Chicken',
    description: 'Roasted chicken, sweet corn, BBQ swirl, oregano crust.',
    price: 280,
    category: FoodCategory.PIZZA,
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 's1',
    name: 'Peri Peri Fries',
    description: 'Golden fries tossed in fiery African peri-peri spice.',
    price: 90,
    category: FoodCategory.SIDES,
    image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 's2',
    name: 'Cheese Garlic Bread',
    description: 'Toasted baguette with garlic butter and melted cheese.',
    price: 120,
    category: FoodCategory.SIDES,
    // Image removed as requested
  },
  {
    id: 'd1',
    name: 'Belgian Choco Shake',
    description: 'Rich dark chocolate blended with vanilla ice cream.',
    price: 110,
    category: FoodCategory.DRINKS,
    image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'd2',
    name: 'Mint Mojito',
    description: 'Refreshing lime and mint with a soda sparkle.',
    price: 80,
    category: FoodCategory.DRINKS,
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=400'
  }
];

export const CATEGORIES = Object.values(FoodCategory);
