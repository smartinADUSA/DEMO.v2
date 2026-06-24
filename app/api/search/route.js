import { NextResponse } from "next/server";

// ✅ Simulated grocery data (acts like Kroger/Giant)
const products = [
  // Yogurt
  { name: "Chobani Greek Yogurt", protein: 25, fiber: 0, water: 85 },
  { name: "Oikos Triple Zero Yogurt", protein: 20, fiber: 10, water: 80 },

  // Fruits
  { name: "Apple", protein: 2, fiber: 15, water: 85 },
  { name: "Banana", protein: 3, fiber: 10, water: 75 },
  { name: "Watermelon", protein: 1, fiber: 2, water: 92 },
  { name: "Strawberries", protein: 2, fiber: 12, water: 91 },

  // Vegetables
  { name: "Broccoli", protein: 10, fiber: 25, water: 85 },
  { name: "Spinach", protein: 8, fiber: 20, water: 90 },
  { name: "Carrots", protein: 2, fiber: 15, water: 88 },

  // Proteins
  { name: "Chicken Breast", protein: 30, fiber: 0, water: 65 },
  { name: "Atlantic Salmon", protein: 25, fiber: 0, water: 70 },
  { name: "Eggs", protein: 20, fiber: 0, water: 75 },

  // Grains
  { name: "Whole Wheat Bread", protein: 8, fiber: 22, water: 40 },
  { name: "Brown Rice", protein: 6, fiber: 15, water: 60 },
  { name: "Oatmeal", protein: 12, fiber: 25, water: 70 },

  // Snacks
  { name: "RXBAR Protein Bar", protein: 30, fiber: 22, water: 20 },
  { name: "Potato Chips", protein: 3, fiber: 2, water: 5 },
  { name: "Granola Bar", protein: 6, fiber: 10, water: 15 },

  // Other
  { name: "Milk", protein: 8, fiber: 0, water: 90 },
  { name: "Almond Milk", protein: 5, fiber: 5, water: 95 },
  { name: "Cheese", protein: 15, fiber: 0, water: 50 },

  { name: "Chia Pudding", protein: 22, fiber: 25, water: 82 },
  { name: "Lentils", protein: 18, fiber: 30, water: 70 }
];


export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q")?.toLowerCase() || "";

  // ✅ Search filter
  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(query)
  );

  // ✅ Better Bites logic
  const results = filtered.map(p => {
    let tags = [];
  
    if (p.protein >= 20) tags.push("P+ High Protein");
    if (p.fiber >= 20) tags.push("F+ Fiber");
    if (p.water >= 80) tags.push("Hydration");
  
    const approved = tags.length >= 2;
  
    const availableAtGiant =
      ["Chobani Greek Yogurt", "RXBAR Protein Bar", "Apple", "Chicken Breast"].includes(p.name);
  
    // ✅ Smart swap recommendation
    let recommendation = "";
    if (!approved) {
      if (p.protein < 20) recommendation = "Try Greek yogurt or protein bars";
      else if (p.fiber < 20) recommendation = "Try lentils or oatmeal";
      else recommendation = "Try fresh fruits for hydration";
    }
  
    return {
      name: p.name,
      tags,
      approved,
      availableAtGiant,
      recommendation
    };
  });
  
  return NextResponse.json(results);
  }