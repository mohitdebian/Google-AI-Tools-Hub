import React, { useState, useMemo } from 'react';
import { Search, Filter, X } from 'lucide-react';
import { TOOLS } from '../constants';
import ToolCard from '../components/ToolCard';
import { SkillLevel, PricingModel, ToolCategory } from '../types';

const ToolsDirectory: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSkill, setSelectedSkill] = useState<string>('');
  const [selectedPricing, setSelectedPricing] = useState<string>('');
  
  const filteredTools = useMemo(() => {
    return TOOLS.filter(tool => {
      const matchesSearch = tool.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            tool.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesSkill = selectedSkill ? tool.skillLevel === selectedSkill : true;
      const matchesPricing = selectedPricing ? tool.pricing.includes(selectedPricing as PricingModel) : true;
      
      return matchesSearch && matchesSkill && matchesPricing;
    });
  }, [searchTerm, selectedSkill, selectedPricing]);

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedSkill('');
    setSelectedPricing('');
  };

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div>
            <h1 className="text-5xl font-doodle font-bold text-slate-900">Directory</h1>
            <p className="text-slate-600 mt-2 font-medium text-lg">Explore the complete Google AI landscape.</p>
          </div>
          
          <div className="w-full md:w-auto flex flex-col sm:flex-row gap-3">
             <div className="relative">
               <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-900" />
               <input 
                 type="text" 
                 placeholder="Search tools..." 
                 className="pl-10 pr-4 py-2 border-2 border-slate-900 rounded-lg focus:ring-0 focus:shadow-[4px_4px_0px_0px_#000] outline-none w-full sm:w-64 font-medium transition-shadow"
                 value={searchTerm}
                 onChange={(e) => setSearchTerm(e.target.value)}
               />
             </div>
             
             <select 
               className="px-3 py-2 border-2 border-slate-900 rounded-lg bg-white text-sm font-bold focus:ring-0 focus:shadow-[4px_4px_0px_0px_#000] outline-none cursor-pointer transition-shadow"
               value={selectedSkill}
               onChange={(e) => setSelectedSkill(e.target.value)}
             >
               <option value="">All Skill Levels</option>
               {Object.values(SkillLevel).map(level => (
                 <option key={level} value={level}>{level}</option>
               ))}
             </select>

             <select 
               className="px-3 py-2 border-2 border-slate-900 rounded-lg bg-white text-sm font-bold focus:ring-0 focus:shadow-[4px_4px_0px_0px_#000] outline-none cursor-pointer transition-shadow"
               value={selectedPricing}
               onChange={(e) => setSelectedPricing(e.target.value)}
             >
               <option value="">All Pricing</option>
               {Object.values(PricingModel).map(price => (
                 <option key={price} value={price}>{price}</option>
               ))}
             </select>
          </div>
        </div>

        {filteredTools.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl border-2 border-dashed border-slate-300">
            <Filter className="h-10 w-10 text-slate-300 mx-auto mb-4" />
            <h3 className="text-xl font-doodle font-bold text-slate-900">No tools found</h3>
            <p className="text-slate-500 mb-6 font-medium">Try adjusting your filters.</p>
            <button onClick={clearFilters} className="text-blue-600 font-bold hover:underline">Clear all filters</button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTools.map(tool => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ToolsDirectory;