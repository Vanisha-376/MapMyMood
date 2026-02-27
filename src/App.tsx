import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AppProvider } from "./context/AppContext";
import Index from "./pages/Index";
import Home from "./pages/Home";
import Tourism from "./pages/Tourism";
import BudgetPlanning from "./pages/BudgetPlanning";
import DecidedPlanning from "./pages/DecidedPlanning";
import Religion from "./pages/Religion";
import PlaceDetails from "./pages/PlaceDetails";
import Whitelist from "./pages/Whitelist";
import Posts from "./pages/Posts";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AppProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/home" element={<Home />} />
            <Route path="/tourism" element={<Tourism />} />
            <Route path="/tourism/budget" element={<BudgetPlanning />} />
            <Route path="/tourism/decided" element={<DecidedPlanning />} />
            <Route path="/religion" element={<Religion />} />
            <Route path="/place/:id" element={<PlaceDetails />} />
            <Route path="/whitelist" element={<Whitelist />} />
            <Route path="/posts" element={<Posts />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </AppProvider>
  </QueryClientProvider>
);

export default App;
