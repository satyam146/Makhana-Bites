import { motion } from "framer-motion";
import { 
  Leaf, Heart, Zap, Wheat, Moon, Brain, 
  Scale, Baby, Sparkles, Timer, Coffee, Shield 
} from "lucide-react";

const mainBenefits = [
  {
    icon: Coffee,
    title: "Perfect Breakfast Companion",
    desc: "Start your day with makhana! Its low glycemic index provides sustained energy without blood sugar spikes, keeping you full and focused until lunch."
  },
  {
    icon: Zap,
    title: "High in Plant Protein",
    desc: "With 9g of protein per 100g serving, makhana helps build muscle, repair tissues, and keeps you energized throughout the day."
  },
  {
    icon: Heart,
    title: "Heart-Healthy Snack",
    desc: "Rich in magnesium and potassium, makhana supports healthy blood pressure and cardiovascular function. Zero cholesterol, zero trans fat."
  },
  {
    icon: Scale,
    title: "Supports Weight Management",
    desc: "Low in calories yet highly satisfying, makhana curbs hunger pangs without adding inches. The fiber content promotes healthy digestion."
  },
  {
    icon: Brain,
    title: "Boosts Brain Function",
    desc: "Thiamine in makhana supports cognitive function and nerve health. Ancient Ayurveda recommends it for improving memory and concentration."
  },
  {
    icon: Moon,
    title: "Promotes Better Sleep",
    desc: "The natural compounds in makhana help calm the nervous system, making it an excellent evening snack for those with insomnia."
  },
];

const whyChoose = [
  {
    icon: Leaf,
    title: "100% Organic",
    desc: "No pesticides, no chemicals — just pure, natural goodness from Bihar's wetlands."
  },
  {
    icon: Wheat,
    title: "Naturally Gluten-Free",
    desc: "Safe for celiac patients and those with gluten sensitivity."
  },
  {
    icon: Baby,
    title: "Safe for All Ages",
    desc: "From toddlers to seniors, makhana is gentle on the stomach and easy to digest."
  },
  {
    icon: Shield,
    title: "Anti-Inflammatory",
    desc: "Contains kaempferol, a powerful antioxidant that fights inflammation."
  },
  {
    icon: Sparkles,
    title: "Anti-Aging Properties",
    desc: "Rich in antioxidants that combat free radicals and promote youthful skin."
  },
  {
    icon: Timer,
    title: "Quick & Convenient",
    desc: "Ready to eat straight from the pack — the perfect on-the-go healthy snack."
  },
];

const nutritionFacts = [
  { label: "Calories", value: "347 kcal", per: "per 100g" },
  { label: "Protein", value: "9.7g", per: "per 100g" },
  { label: "Carbohydrates", value: "76.9g", per: "per 100g" },
  { label: "Fiber", value: "14.5g", per: "per 100g" },
  { label: "Fat", value: "0.1g", per: "per 100g" },
  { label: "Calcium", value: "60mg", per: "per 100g" },
];

export function Benefits() {
  return (
    <section id="benefits" className="py-24 bg-[#F4F5F0]">
      <div className="container mx-auto px-4">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-accent font-medium tracking-wider uppercase text-sm mb-3 block">Health Benefits</span>
          <h2 className="font-serif text-4xl md:text-5xl mb-6">
            Why Makhana is a <span className="text-primary">Superfood</span>
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            For centuries, Ayurveda has celebrated makhana as "Phool Makhana" — a divine offering with incredible health benefits. 
            Modern science now confirms what our ancestors always knew: this humble seed is a nutritional powerhouse.
          </p>
        </div>

        {/* Main Benefits Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
          {mainBenefits.map((benefit, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-shadow"
            >
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary mb-6">
                <benefit.icon className="w-7 h-7" />
              </div>
              <h3 className="font-serif text-xl font-medium mb-3">{benefit.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{benefit.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Why Makhana for Breakfast - Special Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="bg-primary text-primary-foreground rounded-3xl p-8 md:p-12 mb-24"
        >
          <div className="max-w-4xl mx-auto">
            <h3 className="font-serif text-3xl md:text-4xl mb-8 text-center">
              Why Makhana is Perfect for Breakfast
            </h3>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-sm font-bold">1</span>
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">Low Glycemic Index</h4>
                    <p className="text-primary-foreground/80 text-sm">Unlike sugary cereals, makhana releases energy slowly, preventing mid-morning crashes and keeping blood sugar stable.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-sm font-bold">2</span>
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">High Satiety Factor</h4>
                    <p className="text-primary-foreground/80 text-sm">The combination of protein and fiber keeps you feeling full longer, reducing the urge to snack on unhealthy foods.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-sm font-bold">3</span>
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">Light Yet Nutritious</h4>
                    <p className="text-primary-foreground/80 text-sm">Easy to digest and doesn't cause heaviness or bloating — perfect for those who prefer a light morning meal.</p>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-sm font-bold">4</span>
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">Versatile Preparation</h4>
                    <p className="text-primary-foreground/80 text-sm">Enjoy it roasted as-is, with milk like cereal, blended into smoothies, or topped on yogurt with fruits.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-sm font-bold">5</span>
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">Diabetic-Friendly</h4>
                    <p className="text-primary-foreground/80 text-sm">Recommended for diabetics due to its low glycemic load and ability to regulate blood sugar levels naturally.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-sm font-bold">6</span>
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">Fasting Approved</h4>
                    <p className="text-primary-foreground/80 text-sm">Traditionally consumed during Hindu fasts (vrat), makhana provides essential nutrients during religious observances.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Why Choose Section */}
        <div className="mb-24">
          <h3 className="font-serif text-3xl text-center mb-12">
            Why Everyone Should Include Makhana in Their Diet
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyChoose.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                className="flex items-start gap-4 p-6 rounded-xl bg-white/50 hover:bg-white transition-colors"
              >
                <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0 text-accent">
                  <item.icon className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold mb-1">{item.title}</h4>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Nutrition Facts */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white rounded-3xl p-8 md:p-12 shadow-sm"
        >
          <h3 className="font-serif text-3xl text-center mb-8">Nutritional Value</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {nutritionFacts.map((fact, idx) => (
              <div key={idx} className="text-center p-4">
                <p className="text-3xl font-serif font-bold text-primary mb-1">{fact.value}</p>
                <p className="font-medium text-foreground">{fact.label}</p>
                <p className="text-xs text-muted-foreground">{fact.per}</p>
              </div>
            ))}
          </div>
          <p className="text-center text-sm text-muted-foreground mt-8 max-w-2xl mx-auto">
            * Nutritional values are approximate and may vary slightly based on preparation method. 
            Makhana is also rich in magnesium, potassium, phosphorus, iron, and zinc.
          </p>
        </motion.div>

      </div>
    </section>
  );
}
