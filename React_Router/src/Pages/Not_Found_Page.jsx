import React from 'react'
import { NavLink } from 'react-router-dom'

function Not_Found_Page() {
  return (
      <div>
          <h1>Page Not Found</h1>
          <NavLink to={'/Recipes'}>Go to Recipes</NavLink>
    </div>
  )
}

export default Not_Found_Page