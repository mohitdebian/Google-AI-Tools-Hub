import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import ToolFinder from './pages/ToolFinder';
import ToolsDirectory from './pages/ToolsDirectory';
import ToolDetail from './pages/ToolDetail';
import UseCases from './pages/UseCases';
import Compare from './pages/Compare';

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/tool-finder" element={<ToolFinder />} />
            <Route path="/tools" element={<ToolsDirectory />} />
            <Route path="/tools/:slug" element={<ToolDetail />} />
            <Route path="/use-cases" element={<UseCases />} />
            <Route path="/compare" element={<Compare />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;