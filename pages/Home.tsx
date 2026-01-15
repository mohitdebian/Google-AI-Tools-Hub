import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Code2, GraduationCap, Image as ImageIcon, Zap } from 'lucide-react';
import { TOOLS } from '../constants';
import ToolCard from '../components/ToolCard';

const Home: React.FC = () => {
  const popularTools = TOOLS.slice(0, 3);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        {/* Abstract doodle background elements */}
        <div className="absolute top-10 right-10 w-32 h-32 bg-yellow-300 border-4 border-slate-900 rounded-full opacity-100 animate-spin-slow pointer-events-none shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"></div>
        <div className="absolute bottom-10 left-10 w-24 h-24 bg-pink-300 border-4 border-slate-900 transform rotate-12 opacity-100 pointer-events-none shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"></div>
        <div className="absolute top-40 left-20 w-16 h-16 bg-blue-300 border-4 border-slate-900 rounded-lg transform -rotate-12 opacity-100 pointer-events-none shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center px-4 py-1 rounded-full bg-white border-2 border-slate-900 text-slate-900 text-sm font-bold tracking-wide uppercase mb-6 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
            Unofficial Guide
          </div>
          <h1 className="font-doodle text-6xl md:text-8xl font-bold text-slate-900 tracking-tight mb-6 leading-tight">
            Find the right Google AI tool in <br className="hidden md:block"/>
            <span className="relative inline-block text-blue-600 px-2 mt-2 md:mt-0">
              under 30 seconds.
              <svg className="absolute w-full h-4 -bottom-2 left-0 text-yellow-400 opacity-100" viewBox="0 0 100 10" preserveAspectRatio="none">
                 <path d="M0 5 Q 50 15 100 5" stroke="currentColor" strokeWidth="8" fill="none" />
              </svg>
            </span>
          </h1>
          <p className="mt-8 max-w-2xl mx-auto text-xl text-slate-700 font-medium mb-12 bg-white/80 p-2 rounded-lg backdrop-blur-sm border-2 border-transparent">
            Stop guessing. Whether you're a student, developer, or enterprise CTO, discover exactly which Google tool fits your project.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <Link 
              to="/tool-finder" 
              className="inline-flex items-center justify-center px-8 py-4 border-2 border-slate-900 text-2xl font-doodle font-bold rounded-xl text-white bg-blue-600 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] transition-all"
            >
              Start Tool Finder
              <ArrowRight className="ml-2 h-6 w-6" />
            </Link>
            <Link 
              to="/tools" 
              className="inline-flex items-center justify-center px-8 py-4 border-2 border-slate-900 text-2xl font-doodle font-bold rounded-xl text-slate-900 bg-white shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:bg-slate-50 transition-all"
            >
              Browse Directory
            </Link>
          </div>
        </div>
      </section>

      {/* Intent-based Actions */}
      <section className="py-12 -mt-16 relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
             <Link to="/use-cases?category=coding" className="group p-6 bg-blue-100 rounded-xl border-2 border-slate-900 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] transition-all text-center">
                <div className="mx-auto w-14 h-14 bg-white border-2 border-slate-900 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-sm">
                  <Code2 className="h-7 w-7 text-blue-600" />
                </div>
                <h3 className="font-doodle text-2xl font-bold text-slate-900">Build Apps</h3>
                <p className="text-sm font-bold text-slate-600 mt-1">Code faster</p>
             </Link>
             <Link to="/use-cases?category=creators" className="group p-6 bg-purple-100 rounded-xl border-2 border-slate-900 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] transition-all text-center">
                <div className="mx-auto w-14 h-14 bg-white border-2 border-slate-900 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-sm">
                  <ImageIcon className="h-7 w-7 text-purple-600" />
                </div>
                <h3 className="font-doodle text-2xl font-bold text-slate-900">Generate Media</h3>
                <p className="text-sm font-bold text-slate-600 mt-1">Images & Video</p>
             </Link>
             <Link to="/use-cases?category=studying" className="group p-6 bg-green-100 rounded-xl border-2 border-slate-900 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] transition-all text-center">
                <div className="mx-auto w-14 h-14 bg-white border-2 border-slate-900 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-sm">
                  <GraduationCap className="h-7 w-7 text-green-600" />
                </div>
                <h3 className="font-doodle text-2xl font-bold text-slate-900">Study Smarter</h3>
                <p className="text-sm font-bold text-slate-600 mt-1">Research help</p>
             </Link>
             <Link to="/tool-finder" className="group p-6 bg-amber-100 rounded-xl border-2 border-slate-900 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] transition-all text-center">
                <div className="mx-auto w-14 h-14 bg-white border-2 border-slate-900 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-sm">
                  <Zap className="h-7 w-7 text-amber-500" />
                </div>
                <h3 className="font-doodle text-2xl font-bold text-slate-900">Not Sure?</h3>
                <p className="text-sm font-bold text-slate-600 mt-1">Let us help</p>
             </Link>
          </div>
        </div>
      </section>

      {/* Popular Tools */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-5xl font-doodle font-bold text-slate-900">Popular Tools</h2>
            <p className="text-slate-600 mt-2 font-medium text-lg">The most used tools in the ecosystem right now.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {popularTools.map(tool => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </div>
        </div>
      </section>

      {/* Why this platform */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-indigo-600 rounded-3xl overflow-hidden shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] border-4 border-slate-900">
            <div className="grid md:grid-cols-2 gap-0">
              <div className="p-12 md:p-16 flex flex-col justify-center">
                <h2 className="text-4xl font-doodle font-bold text-white mb-6">Why this platform exists</h2>
                <div className="space-y-6">
                  <div className="flex items-start">
                    <div className="flex-shrink-0 h-6 w-6 rounded border-2 border-slate-900 bg-yellow-400 mt-1 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"></div>
                    <div className="ml-4">
                      <h4 className="text-xl font-bold text-white font-doodle">Clarity over Marketing</h4>
                      <p className="text-indigo-100 mt-1 font-medium">Google's naming conventions can be confusing. We speak plain English.</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="flex-shrink-0 h-6 w-6 rounded border-2 border-slate-900 bg-green-400 mt-1 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"></div>
                    <div className="ml-4">
                      <h4 className="text-xl font-bold text-white font-doodle">Intent First</h4>
                      <p className="text-indigo-100 mt-1 font-medium">We start with what you want to do, not what the tool is named.</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-white p-12 md:p-16 flex items-center justify-center border-t-4 md:border-t-0 md:border-l-4 border-slate-900">
                <div className="text-center">
                   <p className="text-3xl font-doodle text-slate-900 mb-6 leading-relaxed">"Is Vertex AI for me? Or should I just use AI Studio?"</p>
                   <p className="text-blue-600 font-bold text-xl uppercase tracking-wider bg-yellow-100 inline-block px-2 transform -rotate-2">We answer that.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;