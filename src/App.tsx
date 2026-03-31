import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import TopNavBar from './components/TopNavBar';
import SideNavBar from './components/SideNavBar';
import Footer from './components/Footer';
import FAB from './components/FAB';
import Home from './pages/Home';
import Academy from './pages/Academy';
import Workspace from './pages/Workspace';
import Media from './pages/Media';

const App: React.FC = () => {
  return (
    <Router>
      <div className="min-h-screen bg-surface flex flex-col">
        <TopNavBar />
        <div className="flex flex-1">
          <SideNavBar />
          <main className="flex-1 lg:ml-72 bg-surface">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/academy" element={<Academy />} />
              <Route path="/workspace" element={<Workspace />} />
              <Route path="/media" element={<Media />} />
            </Routes>
          </main>
        </div>
        <Footer />
        <FAB />
      </div>
    </Router>
  );
};

export default App;
