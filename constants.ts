import { MenuCategory, MenuItem, Review } from './types';

export const MENU_ITEMS: MenuItem[] = [
  // North Indian
  { name: 'Paneer Butter Masala', price: 280, description: 'Rich tomato-cream gravy, fresh cottage cheese', isVeg: true, category: MenuCategory.NORTH_INDIAN },
  { name: 'Dal Makhani', price: 220, description: 'Slow-cooked overnight lentils, smoky finish', isVeg: true, category: MenuCategory.NORTH_INDIAN },
  { name: 'Shahi Paneer', price: 290, description: 'Mughlai-style royal gravy', isVeg: true, category: MenuCategory.NORTH_INDIAN },
  { name: 'Veg Biryani', price: 260, description: 'Fragrant basmati, whole spices, raita', isVeg: true, category: MenuCategory.NORTH_INDIAN },
  // Chinese
  { name: 'Hakka Noodles', price: 210, description: 'Wok-tossed noodles with fresh crunchy vegetables', isVeg: true, category: MenuCategory.CHINESE },
  { name: 'Veg Manchurian', price: 230, description: 'Crispy vegetable dumplings in tangy soy sauce', isVeg: true, category: MenuCategory.CHINESE },
  // Continental
  { name: 'Classic Bruschetta', price: 240, description: 'Toasted baguette, fresh tomatoes, basil, olive oil', isVeg: true, category: MenuCategory.CONTINENTAL },
  { name: 'White Sauce Pasta', price: 310, description: 'Penne in rich creamy béchamel sauce', isVeg: true, category: MenuCategory.CONTINENTAL },
  // Desserts
  { name: 'Gulab Jamun', price: 120, description: 'Warm milk-solid dumplings, rose syrup', isVeg: true, category: MenuCategory.DESSERTS },
  { name: 'Chocolate Brownie Sundae', price: 220, description: 'Warm brownie, vanilla ice cream, chocolate drizzle', isVeg: true, category: MenuCategory.DESSERTS },
  { name: 'Phirni', price: 140, description: 'Set rice pudding, saffron, pistachios', isVeg: true, category: MenuCategory.DESSERTS },
  // Drinks
  { name: 'Cold Coffee', price: 160, description: 'Classic blend with vanilla ice cream', isVeg: true, category: MenuCategory.DRINKS },
  { name: 'Mango Lassi', price: 140, description: 'Thick yogurt blend with alphonso pulp', isVeg: true, category: MenuCategory.DRINKS },
  { name: 'Masala Chai', price: 80, description: 'Brewed with ginger and cardamom', isVeg: true, category: MenuCategory.DRINKS },
];

export const REVIEWS: Review[] = [
  {
    id: '1',
    author: 'Nakul Suhane',
    rating: 5,
    text: "One of the most incredible places in Bhopal in terms of ambience. Lush greenery, exotic food — from presentation to taste, everything is commendable. A long drive to this place is something I highly recommend!",
    source: 'Google Review'
  },
  {
    id: '2',
    author: 'Kapil Sharma',
    rating: 5,
    text: "Exquisite veg food. Must-visit place to share beautiful moments with family and friends. The outdoor alfresco area filled with white stones is absolutely stunning.",
    source: 'Google Review'
  },
  {
    id: '3',
    author: 'Anushka',
    rating: 4,
    text: "Ambience top notch, especially in the evenings. Food was delicious as well. Outdoor sitting is so good plus the music is so soothing. Must visit at night time!",
    source: 'Zomato'
  },
];
