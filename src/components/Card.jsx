import React from "react";

export default function Card({name, prix, enStock, qteEnStock, devise="€"}) {

  return (
    <div className="mycard">
      <h2>{name}</h2>
      <h2>{prix} {devise}</h2>
      <h2>{qteEnStock}</h2>
    </div>
  );
}