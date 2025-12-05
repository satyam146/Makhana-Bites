import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import packagingImage from "@assets/generated_images/minimalist_makhana_packaging_mockup.png";

const products = [
  {
    id: 1,
    name: "Himalayan Pink Salt",
    price: "$5.99",
    description: "Roasted to perfection with a touch of mineral-rich salt.",
    color: "bg-[#F5E6D3]",
    tag: "Bestseller"
  },
  {
    id: 2,
    name: "Peri Peri Heat",
    price: "$5.99",
    description: "A spicy kick of African bird's eye chili and herbs.",
    color: "bg-[#FFE4E1]",
    tag: "New"
  },
  {
    id: 3,
    name: "Cheesy Herbs",
    price: "$6.49",
    description: "Vegan cheese blend with oregano and basil.",
    color: "bg-[#FFF8DC]",
    tag: "Popular"
  }
];

export function Products() {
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
            >
              <div className={`relative aspect-[4/5] rounded-2xl overflow-hidden mb-6 ${product.color} flex items-center justify-center p-8 transition-transform duration-500 group-hover:-translate-y-2`}>
                {product.tag && (
                  <span className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide">
                    {product.tag}
                  </span>
                )}
                <img 
                  src={packagingImage}
                  alt={product.name}
                  className="w-full h-full object-contain drop-shadow-xl transition-transform duration-500 group-hover:scale-105"
                />
                
                <div className="absolute inset-x-0 bottom-0 p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex justify-center">
                   <Button className="rounded-full w-full shadow-lg">Add to Cart</Button>
                </div>
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between items-start">
                  <h3 className="font-serif text-2xl font-medium group-hover:text-primary transition-colors cursor-pointer">
                    {product.name}
                  </h3>
                  <span className="font-medium text-lg">{product.price}</span>
                </div>
                <p className="text-muted-foreground">{product.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
