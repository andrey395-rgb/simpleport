import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "@fontsource-variable/bricolage-grotesque/standard.css";
import "@fontsource/caveat/600.css";
import "aos/dist/aos.css";
import "./index.css";
import { ThemeProvider } from "./common/ThemeContext.jsx";
import AOS from "aos";

AOS.init({
  once: true,
  duration: 650,
  easing: "ease-out-cubic",
  offset: 60,
  disable: () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
});

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ThemeProvider>
      <App />
    </ThemeProvider>
  </React.StrictMode>
);
