import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import packagingImage from "@assets/generated_images/shama_premium_makhana_packaging.png";

export function Products() {
  return (
    <section id="products" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-accent font-medium tracking-wider uppercase text-sm mb-3 block">Our Product</span>
          <h2 className="font-serif text-4xl md:text-5xl mb-6">ShaMa Premium Makhana</h2>
          <p className="text-muted-foreground text-lg">
            Handpicked from Bihar's wetlands, traditionally roasted to perfection. 
            Pure, natural, and packed with nutrition — the way makhana was meant to be.
          </p>
        </div>

        <div className="max-w-lg mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="group relative"
            data-testid="card-product-premium"
          >
            <div className="relative aspect-square rounded-3xl overflow-hidden mb-8 bg-gradient-to-br from-[#F5E6D3] to-[#E8DCC8] flex items-center justify-center p-12 transition-transform duration-500 group-hover:-translate-y-2 shadow-xl">
              <div className="absolute top-6 left-6 bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-bold uppercase tracking-wide">
                Premium Quality
              </div>
              <img 
                src={packagingImage}
                alt="ShaMa Premium Makhana"
                className="w-full h-full object-contain drop-shadow-2xl transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            
            <div className="text-center space-y-4">
              <h3 className="font-serif text-3xl font-medium" data-testid="text-product-name">
                ShaMa Premium Roasted Makhana
              </h3>
              <p className="text-muted-foreground text-lg max-w-md mx-auto" data-testid="text-product-description">
                100% organic fox nuts, lightly roasted with a touch of Himalayan pink salt. 
                High in protein, low in calories, and absolutely delicious.
              </p>
              
              <div className="flex flex-wrap justify-center gap-3 pt-4">
                <span className="px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium">Gluten Free</span>
                <span className="px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium">Vegan</span>
                <span className="px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium">No Preservatives</span>
                <span className="px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium">High Protein</span>
              </div>

              <div className="pt-6">
                <Button 
                  size="lg"
                  className="rounded-full px-12 text-base h-14 shadow-lg"
                  data-testid="button-order-now"
                >
                  Order Now
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
