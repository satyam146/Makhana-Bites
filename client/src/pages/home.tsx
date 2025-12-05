import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/home/Hero";
import { Products } from "@/components/home/Products";
import { Features } from "@/components/home/Features";
import { Story } from "@/components/home/Story";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <Products />
        <Features />
        <Story />
        
        {/* Newsletter / CTA Section */}
        <section className="py-24 bg-primary text-primary-foreground text-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 pattern-grid-lg" />
          <div className="container mx-auto px-4 relative z-10">
            <h2 className="font-serif text-4xl md:text-6xl mb-6">Ready to Snack Better?</h2>
            <p className="text-xl opacity-90 mb-10 max-w-2xl mx-auto">
              Join thousands of happy snackers who have made the switch to the guilt-free crunch.
            </p>
            <button className="bg-accent text-white px-10 py-4 rounded-full text-lg font-bold hover:bg-accent/90 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1">
              Get Your ShaMa Pack Today
            </button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
