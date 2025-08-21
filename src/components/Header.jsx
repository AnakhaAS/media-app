import React from 'react'
import { Container, Navbar } from 'react-bootstrap'
import { Link } from 'react-router-dom'


Container
function Header() {
  return (
    <div>
         <Navbar className="bg-warning">
        <Container>
          <Navbar.Brand>
            <Link to={'/'} style={{textdecoration:"none",color:'blue',fontweight:'30px'}}>
             <i class="fa-solid fa-play fa-beat"></i>
            Media-Player
            </Link>
          </Navbar.Brand>
        </Container>
      </Navbar>
    </div>
  )
}

export default Header