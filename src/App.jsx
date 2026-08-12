import { useState } from "react";
import "./styles/glazed.css";

import { Header } from "./components/Header.jsx";
import { Home } from "./components/Home.jsx";
import { Catalog } from "./components/Catalog.jsx";
import { Contact } from "./components/Contact.jsx";
import { FloatingWhatsApp } from "./components/FloatingWhatsApp.jsx";
import { SITE } from "./config.js";

export default function App() {
  const [page, setPage] = useState("home");

  const goTo = (id) => {
    setPage(id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="glazed">
      <Header page={page} goTo={goTo} />

      <main>
        {page === "home" && <Home goTo={goTo} />}
        {page === "catalog" && <Catalog />}
        {page === "contact" && <Contact />}
      </main>

      <footer>
        © {SITE.year} {SITE.name} Add-on nail sets, sent to your door. Orders confirmed over WhatsApp.
      </footer>

      <FloatingWhatsApp />
    </div>
  );
}
