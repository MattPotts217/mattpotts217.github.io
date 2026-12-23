import { Link } from 'react-router-dom'
import './Navbar.scss'


const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-left">
        Matt Potts
      </div>
      <div className="navbar-right">
        <div>
          <Link to="/">Home</Link>
          <Link to="/journey">Journey</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;