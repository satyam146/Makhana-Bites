import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useQuery, useMutation } from "@tanstack/react-query";
import { fetchProducts, addToCart } from "@/lib/api";
import { toast } from "sonner";
import packagingImage from "@assets/generated_images/minimalist_makhana_packaging_mockup.png";

const colorMap: Record<string, string> = {
  "pink-salt": "bg-[#F5E6D3]",
  "peri-peri": "bg-[#FFE4E1]",
  "cheesy-herbs": "bg-[#FFF8DC]",
};

export function Products() {
  const { data: products = [], isLoading } = useQuery({
    queryKey: ["products"],
    queryFn: fetchProducts,
  });

  const addToCartMutation = useMutation({
    mutationFn: ({ productId }: { productId: number }) => addToCart(productId, 1),
    onSuccess: () => {
      toast.success("Added to cart!");
    },
    onError: () => {
      toast.error("Failed to add to cart");
    },
  });

  if (isLoading) {
    return (
      <section id="products" className="py-24 bg-background">
        <div className="container mx-auto px-4 text-center">
          <p className="text-muted-foreground">Loading products...</p>
        </div>
      </section>
    );
  }
  return (
    <section id="products" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-accent font-medium tracking-wider uppercase text-sm mb-3 block">Our Collection</span>
          <h2 className="font-serif text-4xl md:text-5xl mb-6">Curated Flavors</h2>
          <p className="text-muted-foreground text-lg">
            Small-batch roasted fox nuts seasoned with premium, all-natural ingredients.
            No preservatives, just pure taste.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {products.map((product, idx) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group relative"
              data-testid={`card-product-${product.id}`}
            >
              <div className={`relative aspect-[4/5] rounded-2xl overflow-hidden mb-6 ${colorMap[product.flavor] || "bg-[#F5E6D3]"} flex items-center justify-center p-8 transition-transform duration-500 group-hover:-translate-y-2`}>
                {product.tag && (
                  <span className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide" data-testid={`text-tag-${product.id}`}>
                    {product.tag}
                  </span>
                )}
                <img 
                  src={packagingImage}
                  alt={product.name}
                  className="w-full h-full object-contain drop-shadow-xl transition-transform duration-500 group-hover:scale-105"
                />
                
                <div className="absolute inset-x-0 bottom-0 p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex justify-center">
                   <Button 
                     className="rounded-full w-full shadow-lg"
                     onClick={() => addToCartMutation.mutate({ productId: product.id })}
                     disabled={addToCartMutation.isPending}
                     data-testid={`button-add-to-cart-${product.id}`}
                   >
                     Add to Cart
                   </Button>
                </div>
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between items-start">
                  <h3 className="font-serif text-2xl font-medium group-hover:text-primary transition-colors cursor-pointer" data-testid={`text-product-name-${product.id}`}>
                    {product.name}
                  </h3>
                  <span className="font-medium text-lg" data-testid={`text-product-price-${product.id}`}>${product.price}</span>
                </div>
                <p className="text-muted-foreground" data-testid={`text-product-description-${product.id}`}>{product.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
