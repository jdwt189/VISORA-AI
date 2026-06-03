import Navbar from "@/components/Navbar";
import Pricing from "@/components/Pricing";

export default function PricingPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <div className="py-12">
        <Pricing />
      </div>
      <footer className="py-12 px-6 border-t border-border bg-background">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-primary rounded flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-xs">V</span>
            </div>
            <span className="font-bold">VisionScript AI</span>
          </div>
          <p className="text-sm text-muted-foreground">© 2024 VisionScript AI. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}
