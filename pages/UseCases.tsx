import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { USE_CASES, TOOLS } from '../constants';
import * as Icons from 'lucide-react';

const UseCases: React.FC = () => {
  const location = useLocation();
  const query = new URLSearchParams(location.search);
  const highlightedCategory = query.get('category');

  const bgColors = ['bg-blue-100', 'bg-pink-100', 'bg-yellow-100', 'bg-green-100'];

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-5xl font-doodle font-bold text-slate-900 mb-4">Browse by Use Case</h1>
          <p className="text-lg text-slate-600 font-medium">
            Don't know the tool name? Start with the problem you're trying to solve.
          </p>
        </div>

        <div className="grid gap-12">
          {USE_CASES.map((useCase, idx) => {
            // @ts-ignore
            const Icon = Icons[useCase.iconName] || Icons.HelpCircle;
            const isHighlighted = highlightedCategory === useCase.id;
            const bgColor = bgColors[idx % bgColors.length];

            return (
              <div 
                key={useCase.id} 
                id={useCase.id}
                className={`bg-white rounded-2xl border-2 border-slate-900 ${isHighlighted ? 'ring-4 ring-blue-400 shadow-[8px_8px_0px_0px_#2563eb]' : 'shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]'} overflow-hidden transition-all`}
              >
                <div className="md:flex">
                  <div className={`p-8 md:w-1/3 ${bgColor} border-b-2 md:border-b-0 md:border-r-2 border-slate-900 flex flex-col justify-center`}>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-3 bg-white rounded-lg border-2 border-slate-900 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] text-slate-900">
                        <Icon className="h-6 w-6" />
                      </div>
                      <h2 className="text-3xl font-doodle font-bold text-slate-900">{useCase.title}</h2>
                    </div>
                    <p className="text-slate-800 mb-4 font-bold">{useCase.description}</p>
                    <div className="text-sm font-bold text-slate-600 uppercase tracking-wide">
                      Target: <span className="text-slate-900 bg-white border-2 border-slate-900 px-2 py-0.5 rounded shadow-[1px_1px_0px_0px_#000]">{useCase.targetAudience}</span>
                    </div>
                  </div>
                  
                  <div className="p-8 md:w-2/3 bg-white">
                    <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-6">Recommended Tools</h3>
                    <div className="grid sm:grid-cols-2 gap-4">
                      {useCase.recommendedTools.map(toolId => {
                        const tool = TOOLS.find(t => t.id === toolId);
                        if (!tool) return null;
                        return (
                          <Link 
                            key={tool.id} 
                            to={`/tools/${tool.slug}`}
                            className="flex items-start p-4 rounded-xl border-2 border-slate-200 hover:border-slate-900 hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1 transition-all group bg-white"
                          >
                            <div className="flex-1">
                              <div className="flex items-center justify-between">
                                <h4 className="font-doodle font-bold text-xl text-slate-900 group-hover:text-blue-700">{tool.name}</h4>
                                <Icons.ArrowUpRight className="h-4 w-4 text-slate-900 opacity-0 group-hover:opacity-100 transition-opacity" />
                              </div>
                              <p className="text-xs text-slate-500 mt-1 line-clamp-2 font-medium">{tool.tagline}</p>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default UseCases;