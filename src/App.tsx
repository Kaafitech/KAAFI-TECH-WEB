import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import { Layout } from "@/components/layout/Layout";
import { Preloader } from "@/components/Preloader";
import Home from "@/pages/Home";
import { Analytics } from "@vercel/analytics/react";
const App = () => (
  <ThemeProvider defaultTheme="dark">
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <Preloader />
      <Layout>
        <Home />
      </Layout>
      {/* Vercel Web Analytics */}
      <Analytics />
    </TooltipProvider>
  </ThemeProvider>
);

export default App;
