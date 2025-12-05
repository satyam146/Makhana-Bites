import { motion } from "framer-motion";

import harvestingLotus from "@assets/1718795813makhana-harvesrtwebp_1764923452166.webp";
import farmersCarrying from "@assets/MAKHAN-1-768x512_1764923460037.jpeg";
import makhanaSeeds from "@assets/download_1764923434631.jfif";
import farmerInWater from "@assets/images_1764923456040.jfif";
import makhanaProcess1 from "@assets/Makhana-1-2025-09-d5b1c06ae1c6d139fa3195aecfe8137d_1764923463360.avif";
import makhanaProcess2 from "@assets/Makhana-3-2025-09-f7d65b687b24a31e4faddf8be1f915d4_1764923466951.avif";

const storySteps = [
  {
    title: "The Sacred Wetlands",
    description: "Our journey begins in the pristine wetlands of Bihar, where the lotus plant (Euryale ferox) grows naturally in shallow ponds and lakes. These water bodies have been cultivated for generations by skilled farmers.",
    image: harvestingLotus,
  },
  {
    title: "Traditional Harvesting",
    description: "Local farmers wade into chest-deep water to carefully harvest the makhana seeds by hand. This labor-intensive process has remained unchanged for centuries, preserving the authenticity of every seed.",
    image: farmerInWater,
  },
  {
    title: "From Seed to Snack",
    description: "The harvested black seeds are sun-dried and then roasted over wood fire. When heated, they pop like popcorn, revealing the fluffy white puffs we know as makhana — pure, natural, and nutritious.",
    image: makhanaSeeds,
  },
  {
    title: "Supporting Communities",
    description: "By choosing ShaMa, you support the livelihoods of thousands of farming families in Bihar. We work directly with farmers, ensuring fair wages and sustainable practices.",
    image: farmersCarrying,
  },
];

export function Story() {
  return (
    <section id="story" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-accent font-medium tracking-wider uppercase text-sm mb-3 block">Our Story</span>
          <h2 className="font-serif text-4xl md:text-5xl mb-6">From Bihar's Wetlands to Your Home</h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Makhana, also known as Fox Nuts or Lotus Seeds, has been a treasured superfood in India for over 3,000 years. 
            At ShaMa, we bring you this ancient wisdom in its purest form — handpicked, traditionally roasted, and packed with love.
          </p>
        </div>

        <div className="space-y-24">
          {storySteps.map((step, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className={`grid lg:grid-cols-2 gap-12 items-center ${idx % 2 === 1 ? "lg:flex-row-reverse" : ""}`}
            >
              <div className={`${idx % 2 === 1 ? "lg:order-2" : ""}`}>
                <div className="relative">
                  <div className="absolute -inset-4 bg-primary/5 rounded-3xl -z-10" />
                  <img 
                    src={step.image} 
                    alt={step.title}
                    className="w-full h-80 object-cover rounded-2xl shadow-lg"
                  />
                </div>
              </div>
              
              <div className={`space-y-6 ${idx % 2 === 1 ? "lg:order-1" : ""}`}>
                <div className="flex items-center gap-4">
                  <span className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-serif text-xl font-bold">
                    {idx + 1}
                  </span>
                  <h3 className="font-serif text-3xl font-medium">{step.title}</h3>
                </div>
                <p className="text-lg text-muted-foreground leading-relaxed pl-16">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Process images showcase */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mt-24"
        >
          <h3 className="font-serif text-3xl mb-8 text-center">The Art of Makhana Processing</h3>
          <div className="grid md:grid-cols-2 gap-8">
            <img 
              src={makhanaProcess1} 
              alt="Makhana processing step 1"
              className="w-full h-64 object-cover rounded-2xl shadow-lg"
            />
            <img 
              src={makhanaProcess2} 
              alt="Makhana processing step 2"
              className="w-full h-64 object-cover rounded-2xl shadow-lg"
            />
          </div>
          <p className="text-muted-foreground max-w-2xl mx-auto text-center mt-8">
            Each ShaMa makhana puff carries the essence of Bihar's wetlands — naturally roasted, 
            preservative-free, and packed with protein, antioxidants, and essential minerals.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
