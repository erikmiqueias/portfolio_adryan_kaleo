import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { Toaster } from "@/components/ui/toast";
import { MainLayout } from "./layout/main-layout";
import TargetCursor from "./components/ui/target-cursor";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <TargetCursor
      hideDefaultCursor
      parallaxOn
      spinDuration={2}
      hoverDuration={0.2}
      size={36}
      cornerSize={12}
      thickness={3}
      padding={6}
      dotSize={4}
      cursorColor="#ffffff"
      cursorColorOnTarget="#ffffff"
      blendMode="difference"
      matchRadius
      showLabel
      clickEffect
    />
    <Toaster />
    <MainLayout />
  </StrictMode>,
);
