import React from "react";

function calculAge(annee) {
    return 2026 - annee + 1
}

function Header() {
  const name = "rabah";
  const annee = 2000;
  return (
    <div>
      <h2>Je m'appelle {name}</h2>
      <p>J'ai {calculAge(annee)} ans</p>
      <button>Voir plus</button>
    </div>
  );
}

export default Header;