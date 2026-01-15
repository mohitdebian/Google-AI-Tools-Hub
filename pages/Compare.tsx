import React from 'react';
import { COMPARISONS, TOOLS } from '../constants';
import { Link } from 'react-router-dom';

const Compare: React.FC = () => {
  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-doodle font-bold text-slate-900 mb-4">Compare Tools</h1>
          <p className="text-lg text-slate-600 font-medium">Understand the trade-offs between Google's top AI offerings.</p>
        </div>

        <div className="bg-white rounded-2xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] border-2 border-slate-900 overflow-hidden overflow-x-auto">
          <table className="min-w-full divide-y-2 divide-slate-900">
            <thead className="bg-slate-50">
              <tr>
                <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider border-b-2 border-slate-900">
                  Feature
                </th>
                {COMPARISONS.map(comp => {
                  const tool = TOOLS.find(t => t.id === comp.toolId);
                  return (
                    <th key={comp.toolId} scope="col" className="px-6 py-4 text-left text-lg font-doodle font-bold text-slate-900 border-b-2 border-slate-900">
                      <Link to={`/tools/${tool?.slug}`} className="hover:text-blue-600 hover:underline decoration-wavy">
                        {tool?.name}
                      </Link>
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-slate-200">
              <tr>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-slate-900 bg-slate-50/50">
                  Best For
                </td>
                {COMPARISONS.map(comp => (
                  <td key={comp.toolId} className="px-6 py-4 text-sm font-medium text-slate-600">
                    {comp.useCaseFit}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-slate-900 bg-slate-50/50">
                  Complexity
                </td>
                {COMPARISONS.map(comp => (
                  <td key={comp.toolId} className="px-6 py-4 text-sm font-medium text-slate-600">
                    <span className={`inline-flex px-2 py-1 rounded border-2 border-slate-900 text-xs font-bold
                      ${comp.complexity === 'Low' ? 'bg-green-100 text-green-900' : 
                        comp.complexity === 'Medium' ? 'bg-yellow-100 text-yellow-900' : 
                        'bg-red-100 text-red-900'}`}>
                      {comp.complexity}
                    </span>
                  </td>
                ))}
              </tr>
              <tr>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-slate-900 bg-slate-50/50">
                  Cost
                </td>
                {COMPARISONS.map(comp => (
                  <td key={comp.toolId} className="px-6 py-4 text-sm font-bold text-slate-800">
                    {comp.cost}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-slate-900 bg-slate-50/50">
                  Learning Curve
                </td>
                {COMPARISONS.map(comp => (
                  <td key={comp.toolId} className="px-6 py-4 text-sm font-medium text-slate-600">
                    {comp.learningCurve}
                  </td>
                ))}
              </tr>
              {/* Feature Row: Coding */}
              <tr>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-slate-900 bg-slate-50/50">
                  Coding Capabilities
                </td>
                {COMPARISONS.map(comp => {
                   const tool = TOOLS.find(t => t.id === comp.toolId);
                   const hasCoding = tool?.bestFor.some(t => t.toLowerCase().includes('coding') || t.toLowerCase().includes('dev'));
                   return (
                    <td key={comp.toolId} className="px-6 py-4 text-sm font-medium text-slate-600">
                      {hasCoding ? '✅ Yes' : '❌ Limited'}
                    </td>
                   );
                })}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Compare;