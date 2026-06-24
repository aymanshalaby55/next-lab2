"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import connectDB from "@/lib/db";
import Product from "@/models/Product";
import { auth } from "@/auth";

export type ProductFormState = {
  errors?: {
    name?: string;
    description?: string;
    price?: string;
    category?: string;
    stock?: string;
    _form?: string;
  };
  success?: boolean;
};

function validateProduct(data: FormData) {
  const errors: ProductFormState["errors"] = {};
  const name = data.get("name") as string;
  const description = data.get("description") as string;
  const price = data.get("price") as string;
  const category = data.get("category") as string;
  const stock = data.get("stock") as string;

  if (!name?.trim()) errors.name = "Name is required";
  if (!description?.trim()) errors.description = "Description is required";
  if (!price || isNaN(Number(price)) || Number(price) < 0)
    errors.price = "Valid price is required";
  if (!category?.trim()) errors.category = "Category is required";
  if (stock && (isNaN(Number(stock)) || Number(stock) < 0))
    errors.stock = "Stock must be a positive number";

  return { errors, name, description, price, category, stock };
}

export async function createProduct(
  _prevState: ProductFormState,
  formData: FormData
): Promise<ProductFormState> {
  const session = await auth();
  if (!session?.user) {
    return { errors: { _form: "You must be signed in to create products" } };
  }

  const { errors, name, description, price, category, stock } =
    validateProduct(formData);
  if (Object.keys(errors).length > 0) return { errors };

  try {
    await connectDB();
    await Product.create({
      name: name!.trim(),
      description: description!.trim(),
      price: Number(price),
      image: (formData.get("image") as string) || "",
      category: category!.trim(),
      stock: Number(stock) || 0,
    });

    revalidatePath("/products");
    revalidatePath("/");
  } catch {
    return { errors: { _form: "Failed to create product" } };
  }

  redirect("/products");
}

export async function updateProduct(
  id: string,
  _prevState: ProductFormState,
  formData: FormData
): Promise<ProductFormState> {
  const session = await auth();
  if (!session?.user) {
    return { errors: { _form: "You must be signed in to update products" } };
  }

  const { errors, name, description, price, category, stock } =
    validateProduct(formData);
  if (Object.keys(errors).length > 0) return { errors };

  try {
    await connectDB();
    const product = await Product.findByIdAndUpdate(
      id,
      {
        name: name!.trim(),
        description: description!.trim(),
        price: Number(price),
        image: (formData.get("image") as string) || "",
        category: category!.trim(),
        stock: Number(stock) || 0,
      },
      { new: true, runValidators: true }
    );

    if (!product) {
      return { errors: { _form: "Product not found" } };
    }

    revalidatePath("/products");
    revalidatePath(`/products/${id}`);
    revalidatePath("/");
  } catch {
    return { errors: { _form: "Failed to update product" } };
  }

  redirect(`/products/${id}`);
}

export async function deleteProduct(id: string) {
  const session = await auth();
  if (!session?.user) {
    throw new Error("Unauthorized");
  }

  await connectDB();
  await Product.findByIdAndDelete(id);
  revalidatePath("/products");
  revalidatePath("/");
}
