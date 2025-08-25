import React from 'react'
import { Navbar, NavbarBrand, NavbarCollapse, NavbarLink, NavbarToggle } from "flowbite-react";
import { Link } from 'react-router-dom';


function Header() {
  return (
    <div>
      
<Navbar fluid rounded className='!bg-red-500'>
      <NavbarBrand  as={Link} href="https://flowbite-react.com">
        <img src="https://i.pinimg.com/originals/14/bd/f7/14bdf7aa1794bc0a9965bbff73deefe2.gif" className="mr-3 h-6 sm:h-9" alt="Flowbite React Logo" />
        <span className="self-center whitespace-nowrap text-xl font-semibold dark:text-white">Counter App</span>
      </NavbarBrand>
      <NavbarToggle />
     
    </Navbar>
    </div>
  )
}

export default Header
