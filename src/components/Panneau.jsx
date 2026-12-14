import React from 'react'

function Panneau({children}) {
  return (
     <section className="newarticle">
        <h2>Nouveautés</h2>
        {children}
      </section>
  )
}

export default Panneau