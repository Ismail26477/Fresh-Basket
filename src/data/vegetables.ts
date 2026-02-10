export interface Vegetable {
  id: string;
  name: string;
  nameHi?: string;
  price: number;
  unit: string;
  image: string;
  category: string;
  inStock: boolean;
  discount?: number;
  badge?: string;
}

export const categories = [
  { id: "all", name: "All", icon: "🥬" },
  { id: "leafy", name: "Leafy Greens", icon: "🥬" },
  { id: "roots", name: "Roots & Tubers", icon: "🥕" },
  { id: "fruits", name: "Fruit Vegetables", icon: "🍅" },
  { id: "exotic", name: "Exotic & Premium", icon: "🥦" },
  { id: "daily", name: "Daily Essentials", icon: "🧅" },
  { id: "gourds", name: "Gourds & Squash", icon: "🎃" },
  { id: "beans", name: "Beans & Pods", icon: "🫘" },
];

export const vegetables: Vegetable[] = [
  // Daily Essentials
  { id: "1", name: "Fresh Tomato", price: 40, unit: "kg", image: "🍅", category: "fruits", inStock: true, badge: "Best Seller" },
  { id: "2", name: "Onion", price: 35, unit: "kg", image: "🧅", category: "daily", inStock: true },
  { id: "3", name: "Potato", price: 30, unit: "kg", image: "🥔", category: "roots", inStock: true },
  { id: "4", name: "Green Chilli", price: 80, unit: "kg", image: "🌶️", category: "daily", inStock: true },
  { id: "5", name: "Garlic", price: 120, unit: "kg", image: "🧄", category: "daily", inStock: true },
  { id: "6", name: "Ginger", price: 100, unit: "kg", image: "🫚", category: "roots", inStock: true },
  { id: "7", name: "Lemon", price: 60, unit: "kg", image: "🍋", category: "daily", inStock: true },
  { id: "8", name: "Curry Leaves", price: 10, unit: "bunch", image: "🌿", category: "daily", inStock: true },

  // Leafy Greens
  { id: "9", name: "Spinach (Palak)", price: 25, unit: "bunch", image: "🥬", category: "leafy", inStock: true, badge: "Fresh Today" },
  { id: "10", name: "Coriander (Dhaniya)", price: 15, unit: "bunch", image: "🌿", category: "leafy", inStock: true },
  { id: "11", name: "Mint (Pudina)", price: 15, unit: "bunch", image: "🌱", category: "leafy", inStock: true },
  { id: "12", name: "Fenugreek (Methi)", price: 20, unit: "bunch", image: "🍃", category: "leafy", inStock: true },
  { id: "13", name: "Cabbage", price: 30, unit: "piece", image: "🥬", category: "leafy", inStock: true },
  { id: "14", name: "Lettuce", price: 50, unit: "piece", image: "🥗", category: "leafy", inStock: true },
  { id: "15", name: "Spring Onion", price: 20, unit: "bunch", image: "🧅", category: "leafy", inStock: true },
  { id: "16", name: "Amaranth (Lal Saag)", price: 20, unit: "bunch", image: "🌿", category: "leafy", inStock: true },

  // Roots & Tubers
  { id: "17", name: "Carrot", price: 45, unit: "kg", image: "🥕", category: "roots", inStock: true, discount: 10 },
  { id: "18", name: "Beetroot", price: 50, unit: "kg", image: "🟣", category: "roots", inStock: true },
  { id: "19", name: "Radish (Mooli)", price: 30, unit: "kg", image: "🤍", category: "roots", inStock: true },
  { id: "20", name: "Sweet Potato", price: 40, unit: "kg", image: "🍠", category: "roots", inStock: true },
  { id: "21", name: "Turnip (Shalgam)", price: 35, unit: "kg", image: "🫛", category: "roots", inStock: true },
  { id: "22", name: "Yam (Suran)", price: 50, unit: "kg", image: "🥔", category: "roots", inStock: true },
  { id: "23", name: "Raw Banana", price: 30, unit: "kg", image: "🍌", category: "roots", inStock: true },
  { id: "24", name: "Colocasia (Arbi)", price: 60, unit: "kg", image: "🥔", category: "roots", inStock: true },

  // Fruit Vegetables
  { id: "25", name: "Green Capsicum", price: 60, unit: "kg", image: "🫑", category: "fruits", inStock: true },
  { id: "26", name: "Red Capsicum", price: 120, unit: "kg", image: "🌶️", category: "fruits", inStock: true, badge: "Premium" },
  { id: "27", name: "Yellow Capsicum", price: 120, unit: "kg", image: "🟡", category: "fruits", inStock: true, badge: "Premium" },
  { id: "28", name: "Cauliflower", price: 40, unit: "piece", image: "🤍", category: "fruits", inStock: true },
  { id: "29", name: "Cucumber", price: 35, unit: "kg", image: "🥒", category: "fruits", inStock: true, discount: 15 },
  { id: "30", name: "Brinjal (Baingan)", price: 40, unit: "kg", image: "🍆", category: "fruits", inStock: true },
  { id: "31", name: "Lady Finger (Bhindi)", price: 55, unit: "kg", image: "🟢", category: "fruits", inStock: true },
  { id: "32", name: "Pumpkin (Kaddu)", price: 25, unit: "kg", image: "🎃", category: "fruits", inStock: true },
  { id: "33", name: "Raw Papaya", price: 30, unit: "kg", image: "🟢", category: "fruits", inStock: true },
  { id: "34", name: "Ivy Gourd (Tindora)", price: 50, unit: "kg", image: "🟢", category: "fruits", inStock: true },

  // Exotic & Premium
  { id: "35", name: "Broccoli", price: 90, unit: "kg", image: "🥦", category: "exotic", inStock: true, badge: "Premium" },
  { id: "36", name: "Mushroom", price: 120, unit: "pack", image: "🍄", category: "exotic", inStock: true, badge: "Premium" },
  { id: "37", name: "Sweet Corn", price: 35, unit: "piece", image: "🌽", category: "exotic", inStock: true },
  { id: "38", name: "Zucchini", price: 80, unit: "kg", image: "🥒", category: "exotic", inStock: true },
  { id: "39", name: "Asparagus", price: 200, unit: "bunch", image: "🌿", category: "exotic", inStock: true, badge: "Premium" },
  { id: "40", name: "Cherry Tomato", price: 100, unit: "pack", image: "🍅", category: "exotic", inStock: true },
  { id: "41", name: "Baby Corn", price: 60, unit: "pack", image: "🌽", category: "exotic", inStock: true },
  { id: "42", name: "Avocado", price: 150, unit: "piece", image: "🥑", category: "exotic", inStock: true, badge: "Imported" },
  { id: "43", name: "Celery", price: 70, unit: "bunch", image: "🥬", category: "exotic", inStock: true },
  { id: "44", name: "Parsley", price: 30, unit: "bunch", image: "🌿", category: "exotic", inStock: true },

  // Gourds & Squash
  { id: "45", name: "Bottle Gourd (Lauki)", price: 30, unit: "piece", image: "🟢", category: "gourds", inStock: true },
  { id: "46", name: "Ridge Gourd (Turai)", price: 40, unit: "kg", image: "🟢", category: "gourds", inStock: true },
  { id: "47", name: "Bitter Gourd (Karela)", price: 50, unit: "kg", image: "🟢", category: "gourds", inStock: true },
  { id: "48", name: "Snake Gourd", price: 45, unit: "kg", image: "🟢", category: "gourds", inStock: true },
  { id: "49", name: "Ash Gourd", price: 25, unit: "kg", image: "🟢", category: "gourds", inStock: true },
  { id: "50", name: "Pointed Gourd (Parwal)", price: 55, unit: "kg", image: "🟢", category: "gourds", inStock: true },

  // Beans & Pods
  { id: "51", name: "French Beans", price: 60, unit: "kg", image: "🫘", category: "beans", inStock: true },
  { id: "52", name: "Cluster Beans (Gavar)", price: 50, unit: "kg", image: "🫘", category: "beans", inStock: true },
  { id: "53", name: "Green Peas", price: 80, unit: "kg", image: "🟢", category: "beans", inStock: true, badge: "Seasonal" },
  { id: "54", name: "Broad Beans (Sem)", price: 50, unit: "kg", image: "🫘", category: "beans", inStock: true },
  { id: "55", name: "Drumstick", price: 60, unit: "kg", image: "🟢", category: "beans", inStock: true },
  { id: "56", name: "Snow Peas", price: 120, unit: "pack", image: "🫛", category: "beans", inStock: true, badge: "Premium" },
];

// Helper to get bestsellers
export const getBestsellers = () => vegetables.filter(v => v.badge === "Best Seller" || v.id <= "8").slice(0, 8);

// Helper to get deals
export const getDeals = () => vegetables.filter(v => v.discount);

// Helper to get seasonal/premium
export const getPremium = () => vegetables.filter(v => v.badge === "Premium" || v.badge === "Seasonal" || v.badge === "Imported");

export const deliverySlots = [
  { id: "morning-1", label: "6:00 AM - 8:00 AM", available: true },
  { id: "morning-2", label: "8:00 AM - 10:00 AM", available: true },
  { id: "morning-3", label: "10:00 AM - 12:00 PM", available: true },
  { id: "afternoon-1", label: "12:00 PM - 2:00 PM", available: true },
  { id: "afternoon-2", label: "2:00 PM - 4:00 PM", available: false },
  { id: "evening-1", label: "4:00 PM - 6:00 PM", available: true },
  { id: "evening-2", label: "6:00 PM - 8:00 PM", available: true },
];
