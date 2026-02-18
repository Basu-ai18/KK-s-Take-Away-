
export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: FoodCategory;
  image?: string;
  badge?: string;
}

export enum FoodCategory {
  BURGERS = 'Burgers',
  PIZZA = 'Pizza',
  SIDES = 'Sides',
  DRINKS = 'Drinks',
  DESSERTS = 'Desserts'
}

export interface CartItem extends MenuItem {
  quantity: number;
}
