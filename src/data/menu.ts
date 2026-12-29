export interface MenuItem {
  id: string;
  name: string;
  category: "Meals" | "Snacks" | "Drinks";
  price: number;
  description: string;
  prepTime: string;
}

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "meal-1",
    name: "Chicken Adobo Rice Bowl",
    category: "Meals",
    price: 75,
    description: "Classic savory braised chicken served over steamed jasmine rice.",
    prepTime: "5 min",
  },
  {
    id: "meal-2",
    name: "Tapsilog",
    category: "Meals",
    price: 90,
    description: "Marinated beef tapa, garlic fried rice, and sunny-side-up egg.",
    prepTime: "7 min",
  },
  {
    id: "meal-3",
    name: "Pork Tocino Meal",
    category: "Meals",
    price: 80,
    description: "Sweet cured pork paired with steamed rice and sliced tomato.",
    prepTime: "6 min",
  },
  {
    id: "snack-1",
    name: "Buttered Toast Slices",
    category: "Snacks",
    price: 25,
    description: "Warm golden toasted bread lightly brushed with salted butter.",
    prepTime: "2 min",
  },
  {
    id: "snack-2",
    name: "Turon with Langka",
    category: "Snacks",
    price: 20,
    description: "Crispy caramelized banana spring roll filled with jackfruit.",
    prepTime: "3 min",
  },
  {
    id: "snack-3",
    name: "Ham & Cheese Sandwich",
    category: "Snacks",
    price: 45,
    description: "Toasted white bread layered with savory ham and melted cheese.",
    prepTime: "4 min",
  },
  {
    id: "drink-1",
    name: "Iced Calamansi Juice",
    category: "Drinks",
    price: 25,
    description: "Refreshing freshly squeezed calamansi over ice.",
    prepTime: "1 min",
  },
  {
    id: "drink-2",
    name: "Bottled Drinking Water",
    category: "Drinks",
    price: 15,
    description: "Chilled 500ml purified water bottle.",
    prepTime: "Ready",
  },
];
