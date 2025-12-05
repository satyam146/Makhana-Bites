import type { Product, NewsletterSubscriber } from "@shared/schema";

export async function fetchProducts(): Promise<Product[]> {
  const response = await fetch("/api/products");
  if (!response.ok) {
    throw new Error("Failed to fetch products");
  }
  return response.json();
}

export async function subscribeToNewsletter(email: string): Promise<NewsletterSubscriber> {
  const response = await fetch("/api/newsletter/subscribe", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email }),
  });
  
  if (!response.ok) {
    throw new Error("Failed to subscribe to newsletter");
  }
  
  return response.json();
}

export async function addToCart(productId: number, quantity: number = 1) {
  const response = await fetch("/api/cart", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ productId, quantity }),
  });
  
  if (!response.ok) {
    throw new Error("Failed to add to cart");
  }
  
  return response.json();
}
