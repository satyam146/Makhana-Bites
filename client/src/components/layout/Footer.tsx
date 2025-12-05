import { Link } from "wouter";
import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { subscribeToNewsletter } from "@/lib/api";
import { toast } from "sonner";

function NewsletterForm() {
  const [email, setEmail] = useState("");

  const subscribeMutation = useMutation({
    mutationFn: subscribeToNewsletter,
    onSuccess: () => {
      toast.success("Successfully subscribed to newsletter!");
      setEmail("");
    },
    onError: () => {
      toast.error("Failed to subscribe. Please try again.");
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      subscribeMutation.mutate(email);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <input 
        type="email" 
        placeholder="Enter your email" 
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
        className="bg-white/10 border border-white/20 rounded px-3 py-2 text-sm w-full placeholder:text-white/50 focus:outline-none focus:ring-1 focus:ring-white"
        data-testid="input-newsletter-email"
      />
      <button 
        type="submit"
        disabled={subscribeMutation.isPending}
        className="bg-accent hover:bg-accent/90 text-white px-4 py-2 rounded text-sm font-medium transition-colors disabled:opacity-50"
        data-testid="button-newsletter-subscribe"
      >
        {subscribeMutation.isPending ? "..." : "Join"}
      </button>
    </form>
  );
}

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="space-y-4">
            <h3 className="font-serif text-2xl font-bold">ShaMa</h3>
            <p className="text-primary-foreground/80 text-sm leading-relaxed">
              Premium roasted fox nuts sourced directly from the finest farms in Bihar. 
              Roasted to perfection, naturally healthy.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold mb-6">Shop</h4>
            <ul className="space-y-3 text-sm text-primary-foreground/80">
              <li><a href="#" className="hover:text-white transition-colors">All Products</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Gift Bundles</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Wholesale</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Subscriptions</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6">Company</h4>
            <ul className="space-y-3 text-sm text-primary-foreground/80">
              <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Sustainability</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6">Stay in the loop</h4>
            <p className="text-sm text-primary-foreground/80 mb-4">
              Subscribe for healthy snacking tips and exclusive offers.
            </p>
            <NewsletterForm />
          </div>
        </div>
        
        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-primary-foreground/60">
          <p>© 2025 ShaMa. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
