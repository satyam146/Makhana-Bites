import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import heroImage from "@assets/generated_images/bowl_of_roasted_makhana_on_wooden_table.png";

export function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center bg-[#F9F7F2] overflow-hidden">
      {/* Abstract Background Shape */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-[#E8E4DA] rounded-bl-[100px] -z-10 hidden lg:block" />
      
      <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-8"
        >
          <div className="inline-block px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-primary text-sm font-medium tracking-wide uppercase">
            100% Organic & Roasted
          </div>
          
          <h1 className="font-serif text-5xl md:text-7xl font-medium leading-[1.1] text-foreground">
            The <span className="italic text-accent">Crunch</span> of <br/>
            Pure Health.
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground max-w-md leading-relaxed">
            Ancient superfood meets modern gourmet flavors. 
            Protein-rich, gluten-free fox nuts roasted to perfection.
          </p>
          
          <div className="flex flex-wrap gap-4">
            <Button size="lg" className="rounded-full px-8 text-base h-14">
              Shop Collection
            </Button>
            <Button variant="outline" size="lg" className="rounded-full px-8 text-base h-14 border-primary/20 hover:bg-primary/5 text-primary">
              Our Story
            </Button>
          </div>
          
          <div className="flex gap-8 pt-8 border-t border-border">
            <div>
              <p className="text-3xl font-serif font-medium text-primary">9g</p>
              <p className="text-sm text-muted-foreground">Protein</p>
            </div>
            <div>
              <p className="text-3xl font-serif font-medium text-primary">0g</p>
              <p className="text-sm text-muted-foreground">Trans Fat</p>
            </div>
            <div>
              <p className="text-3xl font-serif font-medium text-primary">100%</p>
              <p className="text-sm text-muted-foreground">Natural</p>
            </div>
          </div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl">
             <img 
               src={heroImage} 
               alt="Bowl of roasted makhana" 
               className="w-full h-auto object-cover aspect-[4/5] md:aspect-square"
             />
          </div>
          
          {/* Decorative elements */}
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            className="absolute -bottom-8 -left-8 bg-white p-6 rounded-xl shadow-lg z-20 max-w-[200px]"
          >
            <p className="font-serif text-lg font-medium mb-1">"Best snack ever!"</p>
            <div className="flex text-accent mb-2">★★★★★</div>
            <p className="text-xs text-muted-foreground">— Sarah J., Verified Buyer</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
