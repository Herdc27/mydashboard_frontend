import React from 'react'
import { Link } from 'react-router-dom'



const NavbarDashboard = (clases) => {

 

  return (
    <navbar class="navbar w-full  px-5 flex around items-center">
      <ol>
        <li>
          <Link to="/">Home</Link>
        </li>
      </ol>
    </navbar>
  );
}

export default NavbarDashboard
