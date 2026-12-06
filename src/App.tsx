
import { useEffect, useState } from "react";
import { Routes, Route } from "react-router";
import "./App.css";

import Home from "./pages/Home";
import GameDetails from "./pages/GameDetails";

import SiteHeader from "./components/SiteHeader";
import SiteFooter from "./components/SiteFooter";

function App() {
  
    //Can Only take "dark"/"light", and initially pulls it from the browser, default to dark
    const [theme, setTheme] = useState<"dark" | "light">(() => {
      const localTheme = localStorage.getItem("theme")

        return localTheme === "light" ? "light":"dark"
    });

    //Do this when theme changes
    //Set the theme to the HTML, and store to browser
    useEffect(() => {
        document.documentElement.setAttribute("data-theme", theme);
        localStorage.setItem("theme", theme);
    }, [theme]);

    //Function passed to the Header, for a header button
    function toggleTheme() {
        setTheme(current => current === "dark" ? "light" : "dark");
    }

    return (
        <>
          <div className="flex min-h-screen flex-col">
            <SiteHeader
                theme={theme}
                onToggleTheme={toggleTheme}
            />
            <main className="flex-1">
              <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/games/:id" element={<GameDetails />} />
              </Routes>
            </main>
            <SiteFooter />
          </div>
        </>
    );
}

export default App;
