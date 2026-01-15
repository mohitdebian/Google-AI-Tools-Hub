import React from 'react';
import { Link } from 'react-router-dom';
import { Tool } from '../types';
import * as Icons from 'lucide-react';

interface ToolCardProps {
  tool: Tool;
}

const ToolCard: React.FC<ToolCardProps> = ({ tool }) => {
  // Dynamic Icon rendering
  // @ts-ignore - Dynamic access to Lucide icons
  const IconComponent = Icons[tool.iconName] || Icons.Box;

  // Assign random-ish colors based on category/length to keep it deterministic but varied
  const shadowColor = tool.category === 'Chatbot' ? 'hover:shadow-[#f472b6]' // pink
    : tool.category === 'IDE' ? 'hover:shadow-[#fbbf24]' // yellow
    : tool.category === 'Cloud Infrastructure' ? 'hover:shadow-[#60a5fa]' // blue
    : 'hover:shadow-[#a78bfa]'; // purple

  return (
    <div className={`bg-white rounded-xl border-2 border-slate-900 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] ${shadowColor} hover:translate-x-[2px] hover:translate-y-[2px] transition-all duration-200 flex flex-col h-full overflow-hidden group`}>
      <div className="p-6 flex-1">
        <div className="flex items-center justify-between mb-4">
          <div className="p-2 bg-blue-50 rounded-lg border-2 border-slate-900 group-hover:bg-blue-100 transition-colors">
            <IconComponent className="h-6 w-6 text-slate-900" />
          </div>
          <span className="font-doodle text-sm font-bold inline-flex items-center px-2 py-0.5 rounded border-2 border-slate-900 bg-yellow-100 text-slate-900">
            {tool.pricing[0]}
          </span>
        </div>
        <h3 className="text-2xl font-doodle font-bold text-slate-900 mb-1">{tool.name}</h3>
        <p className="text-xs font-bold uppercase tracking-wider text-blue-600 mb-3">{tool.category}</p>
        <p className="text-slate-600 text-sm line-clamp-3 mb-4 font-medium">
          {tool.description}
        </p>
        <div className="flex flex-wrap gap-2 mb-4">
          {tool.bestFor.slice(0, 2).map((tag, idx) => (
            <span key={idx} className="text-xs font-bold text-slate-700 bg-slate-50 border-2 border-slate-200 px-2 py-1 rounded-md group-hover:border-slate-300">
              {tag}
            </span>
          ))}
          {tool.bestFor.length > 2 && (
             <span className="text-xs font-bold text-slate-400 px-1 py-1 font-doodle">+ {tool.bestFor.length - 2} more</span>
          )}
        </div>
      </div>
      <div className="p-4 bg-slate-50 border-t-2 border-slate-900">
        <Link 
          to={`/tools/${tool.slug}`}
          className="block w-full text-center py-2 px-4 rounded-lg bg-white border-2 border-slate-900 text-slate-900 font-bold hover:bg-slate-900 hover:text-white transition-all shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-none"
        >
          View Details
        </Link>
      </div>
    </div>
  );
};

export default ToolCard;