import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import CruiseDeals from "./pages/CruiseDeals";
import LastMinuteDeals from "./pages/LastMinuteDeals";
import CruiseShips from "./pages/CruiseShips";
import FindCruise from "./pages/FindCruise";
import SignIn from "./pages/SignIn";
import Destinations from "./pages/Destinations";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/find-cruise" element={<FindCruise />} />
          <Route path="/cruise-deals" element={<CruiseDeals />} />
          <Route path="/cruise-deals/last-minute-cruises" element={<LastMinuteDeals />} />
          <Route path="/cruise-ships" element={<CruiseShips />} />
          <Route path="/destinations" element={<Destinations />} />
          <Route path="/sign-in" element={<SignIn />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
