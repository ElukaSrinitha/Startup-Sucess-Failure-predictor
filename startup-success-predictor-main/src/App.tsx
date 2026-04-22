import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Auth from "./pages/Auth";
import AnalyzeStartup from "./pages/AnalyzeStartup";
import ProjectReport from "./pages/ProjectReport";
import CompareStartups from "./pages/CompareStartups";
import Recommendations from "./pages/Recommendations";
import PitchMode from "./pages/PitchMode";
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
          <Route path="/auth" element={<Auth />} />
          <Route path="/analyze" element={<AnalyzeStartup />} />
          <Route path="/compare" element={<CompareStartups />} />
          <Route path="/recommend" element={<Recommendations />} />
          <Route path="/pitch" element={<PitchMode />} />
          <Route path="/report" element={<ProjectReport />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
