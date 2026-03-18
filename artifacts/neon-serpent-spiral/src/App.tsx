import React from "react";
import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";

import { useGameStore } from "./game/gameState";
import { TitleScreen } from "./pages/TitleScreen";
import { GameScreen } from "./pages/GameScreen";
import { EndingScreen } from "./pages/EndingScreen";

const queryClient = new QueryClient();

// Main game wrapper to handle conditional rendering based on game state
function GameApp() {
  const phase = useGameStore(s => s.phase);

  if (phase === 'title') return <TitleScreen />;
  if (phase === 'exploration') return <GameScreen />;
  if (phase === 'ending') return <EndingScreen />;

  return <TitleScreen />;
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={GameApp} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
