import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-indigo-900 text-white py-12 mt-auto border-t-2 border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-yellow-400 text-2xl font-doodle font-bold mb-4">Google AI Hub</h3>
            <p className="text-indigo-200 text-sm max-w-sm font-medium">
              An unofficial, community-driven guide to help you navigate the Google AI ecosystem. 
              We are not affiliated with Google.
            </p>
          </div>
          <div>
            <h4 className="text-yellow-400 font-bold font-doodle text-xl mb-4">Explore</h4>
            <ul className="space-y-2 text-sm font-medium text-indigo-100">
              <li><Link to="/tool-finder" className="hover:text-white hover:underline decoration-wavy transition-colors">Tool Finder</Link></li>
              <li><Link to="/tools" className="hover:text-white hover:underline decoration-wavy transition-colors">Directory</Link></li>
              <li><Link to="/use-cases" className="hover:text-white hover:underline decoration-wavy transition-colors">Use Cases</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-yellow-400 font-bold font-doodle text-xl mb-4">Legal</h4>
            <ul className="space-y-2 text-sm font-medium text-indigo-100">
              <li><span className="cursor-not-allowed opacity-50">Privacy Policy</span></li>
              <li><span className="cursor-not-allowed opacity-50">Terms of Service</span></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-indigo-800 text-center text-xs text-indigo-300">
          © {new Date().getFullYear()} Google AI Hub. Built for the community.
        </div>
      </div>
    </footer>
  );
};

export default Footer;