export type Product = {
  id: string;
  name: string;
  price_per_kg: number;
  category: string;
  image_url: string;
  is_organic: boolean;
  type: string;
  description: string;
  origin: string;
  nutrients: string[];
};

export const products: Product[] = [
  { 
    id: "1", 
    name: "Heritage Tomato", 
    price_per_kg: 45, 
    category: "Vegetables", 
    image_url: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?q=80&w=1000&auto=format&fit=crop", 
    is_organic: true, 
    type: "Vegetables",
    description: "Sun-ripened heritage tomatoes with a perfect balance of sweetness and acidity.",
    origin: "Himachal Pradesh, India",
    nutrients: ["Vitamin C", "Lycopene", "Potassium"]
  },
  { 
    id: "2", 
    name: "Crimson Red Onion", 
    price_per_kg: 35, 
    category: "Roots", 
    image_url: "https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?q=80&w=1000&auto=format&fit=crop", 
    is_organic: false, 
    type: "Root Vegetables",
    description: "Crisp and pungent red onions, essential for every culinary masterpiece.",
    origin: "Maharashtra, India",
    nutrients: ["Quercetin", "Chromium", "Vitamin C"]
  },
  { 
    id: "3", 
    name: "Garden Fresh Potato", 
    price_per_kg: 28, 
    category: "Roots", 
    image_url: "https://images.unsplash.com/photo-1508747703725-719777637510?q=80&w=1000&auto=format&fit=crop", 
    is_organic: true, 
    type: "Root Vegetables",
    description: "Versatile, earthy potatoes perfect for roasting, mashing, or frying.",
    origin: "Punjab, India",
    nutrients: ["Vitamin B6", "Fiber", "Magnesium"]
  },
  { 
    id: "4", 
    name: "Crown Broccoli", 
    price_per_kg: 135, 
    category: "Green", 
    image_url: "https://images.unsplash.com/photo-1584270354949-c26b0d5b4a0c?q=80&w=1000&auto=format&fit=crop", 
    is_organic: true, 
    type: "Leafy Greens",
    description: "Premium broccoli crowns, packed with vitamins and a satisfying crunch.",
    origin: "Ooty, India",
    nutrients: ["Vitamin K", "Folate", "Fiber"]
  },
  {
    id: "5",
    name: "Organic Nantes Carrot",
    price_per_kg: 55,
    category: "Roots",
    image_url: "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?q=80&w=1000&auto=format&fit=crop",
    is_organic: true,
    type: "Root Vegetables",
    description: "Sweet and slender carrots, locally grown using sustainable organic methods.",
    origin: "Nilgiris, India",
    nutrients: ["Beta-carotene", "Vitamin K1", "Biotin"]
  },
  { 
    id: "7", 
    name: "Baby Spinach", 
    price_per_kg: 60, 
    category: "Leafy", 
    image_url: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?q=80&w=1000&auto=format&fit=crop", 
    is_organic: true, 
    type: "Leafy Greens",
    description: "Tender baby spinach leaves, rich in iron and perfect for healthy smoothies.",
    origin: "Maharashtra, India",
    nutrients: ["Iron", "Calcium", "Vitamin A"]
  },
  {
    id: "8",
    name: "Purple Eggplant",
    price_per_kg: 70,
    category: "Vegetables",
    image_url: "https://images.unsplash.com/photo-1574316071802-0d684efa7bf5?q=80&w=1000&auto=format&fit=crop",
    is_organic: true,
    type: "Vegetables",
    description: "Glossy purple eggplants with a meaty texture, ideal for global cuisines.",
    origin: "Andhra Pradesh, India",
    nutrients: ["Manganese", "Folate", "Fiber"]
  },
  { 
    id: "9", 
    name: "Fresh Garlic", 
    price_per_kg: 240, 
    category: "Herbs", 
    image_url: "https://images.unsplash.com/photo-1540148426945-6cf22a6b2383?q=80&w=1000&auto=format&fit=crop", 
    is_organic: true, 
    type: "Daily Essentials",
    description: "Aromatic and pungent garlic bulbs to elevate any dish's flavor profile.",
    origin: "Madhya Pradesh, India",
    nutrients: ["Manganese", "Vitamin B6", "Vitamin C"]
  },
  {
    id: "10",
    name: "English Cucumber",
    price_per_kg: 50,
    category: "Salads",
    image_url: "https://images.unsplash.com/photo-1449300079323-02e209d9d02e?q=80&w=1000&auto=format&fit=crop",
    is_organic: false,
    type: "Daily Essentials",
    description: "Cool and hydrating cucumbers with thin skin and minimal seeds.",
    origin: "Karnataka, India",
    nutrients: ["Vitamin K", "Potassium", "Vitamin C"]
  },
  {
    id: "11",
    name: "Snowy Cauliflower",
    price_per_kg: 110,
    category: "Green",
    image_url: "https://images.unsplash.com/photo-1568584711075-3d021a7c3ec3?q=80&w=1000&auto=format&fit=crop",
    is_organic: true,
    type: "Vegetables",
    description: "Fresh, white cauliflower florets, a versatile low-carb favorite.",
    origin: "Haryana, India",
    nutrients: ["Vitamin C", "Vitamin K", "Folate"]
  },
  {
    id: "12",
    name: "Zesty Lemon",
    price_per_kg: 180,
    category: "Essentials",
    image_url: "https://images.unsplash.com/photo-1585059895316-1e6383693512?q=80&w=1000&auto=format&fit=crop",
    is_organic: true,
    type: "Daily Essentials",
    description: "Juicy, bright lemons to add a burst of freshness to your meals.",
    origin: "Gujarat, India",
    nutrients: ["Vitamin C", "Soluble Fiber", "Citric Acid"]
  },
  { 
    id: "13", 
    name: "Organic Honeycrisp Apple", 
    price_per_kg: 280, 
    category: "Fruits", 
    image_url: "https://images.unsplash.com/photo-1560806887-1e4807db0dfc?q=80&w=1000&auto=format&fit=crop", 
    is_organic: true, 
    type: "Organic Fruits",
    description: "Extraordinarily crisp and sweet apples, the ultimate healthy snack.",
    origin: "Kashmir, India",
    nutrients: ["Fiber", "Vitamin C", "Antioxidants"]
  },
  { 
    id: "14", 
    name: "Alphonso Mango", 
    price_per_kg: 450, 
    category: "Fruits", 
    image_url: "https://images.unsplash.com/photo-1553279768-865429fa0078?q=80&w=1000&auto=format&fit=crop", 
    is_organic: true, 
    type: "Organic Fruits",
    description: "The 'King of Mangoes' – rich, creamy, and intensely aromatic.",
    origin: "Ratnagiri, India",
    nutrients: ["Vitamin A", "Vitamin C", "Potassium"]
  },
  { 
    id: "15", 
    name: "Fresh Ginger Root", 
    price_per_kg: 320, 
    category: "Herbs", 
    image_url: "https://images.unsplash.com/photo-1599940824399-b87987ceb72a?q=80&w=1000&auto=format&fit=crop", 
    is_organic: true, 
    type: "Daily Essentials",
    description: "Pungent and spicy ginger, perfect for teas, curries, and health elixirs.",
    origin: "Kerala, India",
    nutrients: ["Gingerol", "Magnesium", "Vitamin C"]
  }
];
