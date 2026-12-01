
import { NavLink } from 'react-router-dom';
import './FolderNavigation.css';

function FolderNavigation() {
  return (
    <nav className="folder-navigation">

      <NavLink to="/" end className="folder-tab">
        <span className="nav-dot">.</span>
        <em>my</em>
        <span>SPACE</span>
      </NavLink>

      <NavLink to="/experience" className="folder-tab">
        <span className="nav-dot">.</span>
        <em>my</em>
        <span>EXPERIENCE</span>
      </NavLink>

      <NavLink to="/projects" className="folder-tab">
        <span className="nav-dot">.</span>
        <em>my</em>
        <span>PROJECTS</span>
      </NavLink>

    </nav>
  );
}

export default FolderNavigation;
