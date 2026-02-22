import { TooltipProvider } from "@/shared/components/ui/tooltip";
import { Router } from "./router.provider";

export function Provider() {
  return (
    <TooltipProvider>
      <Router />
    </TooltipProvider>
  );
}
