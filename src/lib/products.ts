import connectDB from "@/lib/db";
import Product from "@/models/Product";

export interface SerializedProduct {
  _id: string;
  name: string;
  description: string;
  price: number;
  image?: string;
  category: string;
  stock: number;
  createdAt?: string;
  updatedAt?: string;
}

export async function getProducts(limit?: number): Promise<SerializedProduct[]> {
  await connectDB();
  const query = Product.find({}).sort({ createdAt: -1 });
  if (limit) query.limit(limit);
  const products = await query.lean();
  return JSON.parse(JSON.stringify(products));
}

export async function getProductById(id: string): Promise<SerializedProduct | null> {
  await connectDB();
  const product = await Product.findById(id).lean();
  if (!product) return null;
  return JSON.parse(JSON.stringify(product));
}
