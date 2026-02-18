export enum MenuCategory {
  NORTH_INDIAN = 'North Indian',
  CHINESE = 'Chinese',
  CONTINENTAL = 'Continental',
  DESSERTS = 'Desserts',
  DRINKS = 'Drinks'
}

export interface MenuItem {
  name: string;
  price: number;
  description: string;
  isVeg: boolean;
  category: MenuCategory;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  text: string;
  source: 'Google Review' | 'Zomato';
}

export interface NavLink {
  label: string;
  href: string;
}
