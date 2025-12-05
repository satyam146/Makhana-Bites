import { motion } from "framer-motion";
import featureImage from "@assets/generated_images/floating_makhana_with_spices.png";
import { Leaf, Heart, Zap, Wheat } from "lucide-react";

const features = [
  {
    icon: Leaf,
    title: "100% Organic",
    desc: "Sourced directly from sustainable farms in Bihar, India."
  },
  {
    icon: Heart,
    title: "Heart Healthy",
    desc: "Low in cholesterol, sodium, and saturated fats."
  },
  {
    icon: Zap,
    title: "Plant Protein",
    desc: "Packed with 9g of plant-based protein per serving."
  },
  {
    icon: Wheat,
    title: "Gluten Free",
    desc: "Naturally gluten-free and safe for all diets."
  }
];

export function Features() {
  return (
    <section id="benefits" className="py-24 bg-[#F4F5F0] overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-2 lg:order-1"
          >
            <h2 className="font-serif text-4xl md:text-5xl mb-8 leading-tight">
              Why Switch to <br/> <span className="text-primary">Makhana?</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-12 leading-relaxed">
              Often called "God's Food," Fox Nuts have been used in Ayurveda for centuries. 
              They offer the crunch of popcorn without the guilt, packed with antioxidants 
              and essential minerals like magnesium and potassium.
            </p>

            <div className="grid sm:grid-cols-2 gap-8">
              {features.map((f, idx) => (
                <div key={idx} className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 text-primary">
                    <f.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-2">{f.title}</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {f.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, rotate: 10 }}
            whileInView={{ opacity: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="order-1 lg:order-2 relative"
          >
             <div className="absolute inset-0 bg-accent/5 rounded-full blur-3xl -z-10 transform scale-90" />
             <img 
               src={featureImage} 
               alt="Floating makhana ingredients" 
               className="w-full h-auto object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-700"
             />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
