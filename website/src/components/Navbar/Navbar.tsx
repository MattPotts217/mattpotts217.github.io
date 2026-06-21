import { Link } from 'react-router-dom'
import './Navbar.scss'
import Home from '../../pages/home/Home.tsx'


const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-right">
        <div>
          <Link to="/">Home</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;