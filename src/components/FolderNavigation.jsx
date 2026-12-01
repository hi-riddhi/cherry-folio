
import { NavLink } from 'react-router-dom';
import './FolderNavigation.css';

function FolderNavigation() {
  return (
    <nav className="folder-navigation">
      <NavLink to="/" end className="folder-tab">
        SPACE
      </NavLink>

      <NavLink to="/experience" className="folder-tab">
        EXPERIENCE
      </NavLink>

      <NavLink to="/projects" className="folder-tab">
        PROJECTS
      </NavLink>
    </nav>
  );
}

export default FolderNavigation;
