import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowLeft, ExternalLink, CheckCircle, XCircle, Info, Layers } from 'lucide-react';
import { TOOLS } from '../constants';
import * as Icons from 'lucide-react';

const ToolDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const tool = TOOLS.find(t => t.slug === slug);

  if (!tool) {
    return <Navigate to="/tools" replace />;
  }

  // @ts-ignore
  const IconComponent = Icons[tool.iconName] || Icons.Box;

  // Find alternatives (tools in same category but not this one)
  const alternatives = TOOLS.filter(t => t.category === tool.category && t.id !== tool.id).slice(0, 2);

  return (
    <div className="min-h-screen bg-transparent">
      {/* Header */}
      <div className="bg-white border-b-2 border-slate-900">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <Link to="/tools" className="inline-flex items-center text-sm font-bold text-slate-500 hover:text-slate-900 mb-6 group">
            <ArrowLeft className="h-4 w-4 mr-1 group-hover:-translate-x-1 transition-transform" />
            Back to Directory
          </Link>
          
          <div className="flex flex-col md:flex-row md:items-start gap-6">
            <div className="p-4 bg-yellow-300 rounded-2xl border-2 border-slate-900 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              <IconComponent className="h-12 w-12 text-slate-900" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                 <h1 className="text-4xl md:text-5xl font-doodle font-bold text-slate-900">{tool.name}</h1>
                 <span className="px-3 py-1 bg-blue-100 border-2 border-slate-900 text-blue-900 text-xs font-bold rounded shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] uppercase">
                   {tool.category}
                 </span>
              </div>
              <p className="text-xl text-slate-600 max-w-2xl font-medium">{tool.tagline}</p>
            </div>
            <div className="flex-shrink-0">
               <a 
                 href={tool.link} 
                 target="_blank" 
                 rel="noreferrer"
                 className="inline-flex items-center px-6 py-3 border-2 border-slate-900 text-base font-bold rounded-lg shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] text-white bg-blue-600 hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all"
               >
                 Launch Tool
                 <ExternalLink className="ml-2 h-4 w-4" />
               </a>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            <section>
              <h2 className="text-3xl font-doodle font-bold text-slate-900 mb-4">Overview</h2>
              <p className="text-slate-800 leading-relaxed text-lg font-medium">
                {tool.description}
              </p>
            </section>

            <div className="grid md:grid-cols-2 gap-8">
              <section className="bg-green-100 rounded-xl p-6 border-2 border-slate-900 shadow-[4px_4px_0px_0px_#22c55e]">
                <h3 className="font-bold text-slate-900 mb-4 flex items-center text-lg">
                  <CheckCircle className="h-5 w-5 mr-2 text-green-700" />
                  Best For
                </h3>
                <ul className="space-y-3">
                  {tool.bestFor.map((item, i) => (
                    <li key={i} className="flex items-start text-slate-800 font-medium">
                      <span className="mr-2">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </section>

              <section className="bg-red-100 rounded-xl p-6 border-2 border-slate-900 shadow-[4px_4px_0px_0px_#ef4444]">
                <h3 className="font-bold text-slate-900 mb-4 flex items-center text-lg">
                  <XCircle className="h-5 w-5 mr-2 text-red-700" />
                  Not Recommended For
                </h3>
                <ul className="space-y-3">
                  {tool.notRecommendedFor.map((item, i) => (
                    <li key={i} className="flex items-start text-slate-800 font-medium">
                      <span className="mr-2">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            <section>
              <h2 className="text-3xl font-doodle font-bold text-slate-900 mb-6">Key Features</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {tool.features.map((feature, i) => (
                  <div key={i} className="flex items-center p-3 bg-white rounded-lg border-2 border-slate-900 shadow-sm">
                    <Layers className="h-4 w-4 text-blue-600 mr-3" />
                    <span className="text-slate-900 font-bold">{feature}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            <div className="bg-white rounded-xl p-6 border-2 border-slate-900 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
              <h3 className="font-bold text-slate-900 mb-4 flex items-center text-lg font-doodle">
                <Info className="h-4 w-4 mr-2 text-slate-900" />
                Quick Facts
              </h3>
              <div className="space-y-4">
                <div>
                  <span className="block text-xs font-bold text-slate-500 uppercase">Pricing</span>
                  <div className="flex gap-2 mt-1 flex-wrap">
                    {tool.pricing.map(p => (
                      <span key={p} className="inline-flex px-2 py-1 bg-yellow-200 border-2 border-slate-900 rounded text-sm font-bold text-slate-900">
                        {p}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <span className="block text-xs font-bold text-slate-500 uppercase">Skill Level</span>
                  <span className="block mt-1 text-slate-900 font-bold">{tool.skillLevel}</span>
                </div>
                <div>
                  <span className="block text-xs font-bold text-slate-500 uppercase">Platform</span>
                  <div className="flex gap-2 mt-1">
                     {tool.platforms.map(p => (
                       <span key={p} className="text-sm font-medium text-slate-700 bg-slate-100 px-2 rounded">{p}</span>
                     ))}
                  </div>
                </div>
              </div>
            </div>

            {alternatives.length > 0 && (
              <div>
                <h3 className="font-doodle font-bold text-slate-900 text-xl mb-4">Alternatives</h3>
                <div className="space-y-4">
                  {alternatives.map(alt => (
                    <Link key={alt.id} to={`/tools/${alt.slug}`} className="block p-4 rounded-lg border-2 border-slate-200 bg-white hover:border-slate-900 hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1 transition-all">
                       <h4 className="font-bold text-slate-900">{alt.name}</h4>
                       <p className="text-xs text-slate-500 mt-1 line-clamp-2 font-medium">{alt.tagline}</p>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};

export default ToolDetail;