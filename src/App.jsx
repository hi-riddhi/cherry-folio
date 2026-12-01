
import { Routes, Route } from 'react-router-dom';

import FolderNavigation from './components/FolderNavigation';

import MySpace from './pages/my-space/Myspace';
import Experience from './pages/my-experience/Experience';
import Projects from './pages/my-projects/Projects';

import './App.css';

function App() {
  return (
    <>
      <FolderNavigation />

      <Routes>
        <Route path="/" element={<MySpace />} />
        <Route path="/experience" element={<Experience />} />
        <Route path="/projects" element={<Projects />} />
      </Routes>
    </>
  );
}

export default App;
