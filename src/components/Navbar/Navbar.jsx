import { Link } from 'react-router'
import './Navbar.css'

export default function Navbar() {
  return (
    <div>
        <nav className="navbar">
          <ul className='nav-links'>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/animals">Animals</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </nav>
    </div>
  )
}
