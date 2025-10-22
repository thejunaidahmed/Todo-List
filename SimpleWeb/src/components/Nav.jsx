import React from 'react'
import { NavLink } from 'react-router-dom'

function Nav() {
  return (
      <div>
          <header>
              <h1>Logo</h1>
              <ul>
                  <li><NavLink to='/'>Home</NavLink></li>
                  <li><NavLink to='/about'>About</NavLink></li>
                  <li><NavLink to='/contact'>Contact</NavLink></li>
              </ul>
          </header>
    </div>
  )
}

export default Nav