import React from 'react'
import { useLocation } from 'react-router-dom'

function Recipes() {

  const location = useLocation();
  console.log(location);
  

  return (
      <div>
          <h1>Recipes</h1>
    </div>
  )
}

export default Recipes