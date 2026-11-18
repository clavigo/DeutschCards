import React, { useEffect } from "react";
import { HomePage } from "./pages/HomePage";

export default function App() {
  useEffect(() => {
    document.documentElement.classList.remove("dark");
  }, []);

  return <HomePage isDarkMode={false} />;
}
