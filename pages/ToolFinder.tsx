import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Check, Sparkles, AlertCircle, Loader2 } from 'lucide-react';
import { TOOLS } from '../constants';
import ToolCard from '../components/ToolCard';
import { getSmartRecommendation } from '../services/geminiService';

const ToolFinder: React.FC = () => {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [isAiMode, setIsAiMode] = useState(false);
  const [aiQuery, setAiQuery] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiRecommendation, setAiRecommendation] = useState<{tool: any, reasoning: string} | null>(null);

  const steps = [
    {
      id: 'goal',
      question: "What do you want to create?",
      color: "bg-pink-100",
      options: [
        { value: 'text', label: 'Text / Research', desc: 'Blogs, essays, study notes' },
        { value: 'code', label: 'Code / Apps', desc: 'Web apps, scripts, tools' },
        { value: 'media', label: 'Image / Audio / Video', desc: 'Creative assets' },
        { value: 'model', label: 'Custom AI Models', desc: 'Fine-tuning, Training' },
      ]
    },
    {
      id: 'role',
      question: "Which describes you best?",
      color: "bg-blue-100",
      options: [
        { value: 'student', label: 'Student / Learner', desc: 'Learning the ropes' },
        { value: 'dev', label: 'Developer', desc: 'I write code' },
        { value: 'non-tech', label: 'Business / Creator', desc: 'No coding skills' },
        { value: 'enterprise', label: 'Enterprise CTO', desc: 'Security & Scale' },
      ]
    },
    {
      id: 'scale',
      question: "What is the scale?",
      color: "bg-green-100",
      options: [
        { value: 'personal', label: 'Personal Project', desc: 'Just for me or a few users' },
        { value: 'mvp', label: 'MVP / Startup', desc: 'Getting to market' },
        { value: 'production', label: 'High Scale Production', desc: 'Millions of users' },
      ]
    }
  ];

  const handleOptionSelect = (key: string, value: string) => {
    setAnswers(prev => ({ ...prev, [key]: value }));
    if (step < steps.length - 1) {
      setStep(step + 1);
    } else {
      setStep(step + 1); // Move to results
    }
  };

  const calculateResult = () => {
    // Media logic
    if (answers.goal === 'media') {
       if (answers.role === 'enterprise') return 'vertex-ai';
       return 'imagen'; // Default to image generation for creators
    }

    // Studying logic
    if (answers.goal === 'text' && answers.role === 'student') return 'notebooklm';

    // Coding & Dev logic
    if (answers.goal === 'code' && answers.role === 'dev') {
        if (answers.scale === 'personal') return 'firebase-studio';
        return 'ai-studio';
    }

    // Models & On-device
    if (answers.goal === 'model') {
        if (answers.scale === 'personal') return 'gemma';
        return 'vertex-ai';
    }
    
    // Enterprise fallback
    if (answers.role === 'enterprise') return 'vertex-ai';

    // General fallback
    return 'gemini-advanced';
  };

  const getResultTool = () => {
    const slug = calculateResult();
    return TOOLS.find(t => t.slug === slug) || TOOLS[0];
  };

  const handleAiSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiQuery.trim()) return;
    
    setAiLoading(true);
    try {
      const jsonStr = await getSmartRecommendation(aiQuery);
      const data = JSON.parse(jsonStr);
      const tool = TOOLS.find(t => t.slug === data.recommendedSlug) || TOOLS[0];
      setAiRecommendation({ tool, reasoning: data.reasoning });
    } catch (err) {
      console.error(err);
    } finally {
      setAiLoading(false);
    }
  };

  const renderAiAdvisor = () => (
    <div className="w-full max-w-2xl mx-auto">
       <div className="bg-white rounded-2xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] border-2 border-slate-900 overflow-hidden">
         <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-8 text-white border-b-2 border-slate-900">
           <div className="flex items-center gap-3 mb-2">
             <Sparkles className="h-6 w-6 text-yellow-300" />
             <h2 className="text-3xl font-doodle font-bold">AI Advisor</h2>
           </div>
           <p className="text-indigo-100 font-medium">Describe your project in plain English, and I'll find the perfect tool.</p>
         </div>

         <div className="p-8 bg-yellow-50">
           {!aiRecommendation ? (
             <form onSubmit={handleAiSubmit}>
               <label className="block text-xl font-bold font-doodle text-slate-900 mb-2">Tell me what you want to do</label>
               <textarea
                 className="w-full border-2 border-slate-900 rounded-xl p-4 focus:ring-0 focus:border-blue-600 focus:shadow-[4px_4px_0px_0px_#2563eb] outline-none transition-all h-32 text-lg font-medium"
                 placeholder="e.g., I want to build a python script that analyzes stock market pdfs automatically."
                 value={aiQuery}
                 onChange={(e) => setAiQuery(e.target.value)}
               ></textarea>
               <div className="mt-6 flex justify-between items-center">
                 <button 
                    type="button" 
                    onClick={() => setIsAiMode(false)}
                    className="text-slate-600 hover:text-slate-900 text-sm font-bold underline decoration-2 underline-offset-4"
                 >
                   Back to Wizard
                 </button>
                 <button
                   type="submit"
                   disabled={aiLoading || !aiQuery}
                   className="inline-flex items-center px-6 py-3 border-2 border-slate-900 text-base font-bold rounded-lg shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] text-white bg-indigo-600 hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                 >
                   {aiLoading ? <><Loader2 className="animate-spin -ml-1 mr-2 h-5 w-5"/> Thinking...</> : 'Find Tool'}
                 </button>
               </div>
             </form>
           ) : (
             <div className="animate-fade-in">
               <div className="mb-6 p-6 bg-white rounded-xl border-2 border-slate-900 text-indigo-900 shadow-[4px_4px_0px_0px_rgba(0,0,0,0.1)]">
                 <p className="font-bold font-doodle text-2xl mb-2 text-indigo-700">Advisor's Reasoning:</p>
                 <p className="text-lg font-medium leading-relaxed">{aiRecommendation.reasoning}</p>
               </div>
               <h3 className="text-2xl font-bold font-doodle text-slate-900 mb-6 text-center">Recommended Tool</h3>
               <div className="max-w-md mx-auto transform rotate-1 hover:rotate-0 transition-transform">
                 <ToolCard tool={aiRecommendation.tool} />
               </div>
               <button 
                  onClick={() => { setAiRecommendation(null); setAiQuery(''); }}
                  className="mt-10 w-full py-2 text-center text-indigo-600 font-bold hover:text-indigo-800 underline decoration-2 underline-offset-4"
               >
                 Ask something else
               </button>
             </div>
           )}
         </div>
       </div>
    </div>
  );

  if (isAiMode) {
    return (
      <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center">
        {renderAiAdvisor()}
      </div>
    );
  }

  // Result View
  if (step >= steps.length) {
    const resultTool = getResultTool();
    return (
      <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
             <div className="inline-block px-4 py-1 mb-4 bg-green-200 border-2 border-slate-900 rounded-full font-bold text-green-900 uppercase tracking-widest text-xs">Success</div>
             <h1 className="text-5xl font-doodle font-bold text-slate-900 mb-4">We found your match.</h1>
             <p className="text-slate-700 font-medium text-xl">Based on your needs, here is the best starting point.</p>
          </div>

          <div className="grid md:grid-cols-5 gap-8">
            <div className="md:col-span-3">
               <div className="bg-white rounded-2xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] border-2 border-slate-900 overflow-hidden relative">
                 <div className="absolute top-0 left-0 w-full h-3 bg-blue-500"></div>
                 <div className="p-8">
                   <div className="inline-block px-3 py-1 bg-green-100 border-2 border-slate-900 text-green-800 rounded text-xs font-bold uppercase tracking-wide mb-4">
                     Primary Recommendation
                   </div>
                   <h2 className="text-4xl font-doodle font-bold text-slate-900 mb-2">{resultTool.name}</h2>
                   <p className="text-lg text-slate-600 mb-6 font-medium">{resultTool.description}</p>
                   
                   <div className="space-y-3 mb-8">
                     <h4 className="font-bold text-slate-900 border-b-2 border-slate-100 pb-2">Why this fits you:</h4>
                     <ul className="space-y-2 mt-4">
                       {resultTool.bestFor.slice(0, 3).map((feat, i) => (
                         <li key={i} className="flex items-start">
                           <div className="bg-green-100 rounded-full p-1 mr-2 border-2 border-slate-900">
                             <Check className="h-3 w-3 text-green-700 shrink-0" />
                           </div>
                           <span className="text-slate-800 text-sm font-bold">{feat}</span>
                         </li>
                       ))}
                     </ul>
                   </div>

                   <a 
                     href={resultTool.link} 
                     target="_blank" 
                     rel="noreferrer"
                     className="block w-full text-center py-4 px-6 rounded-xl bg-blue-600 text-white font-bold text-xl border-2 border-slate-900 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all"
                   >
                     Launch {resultTool.name}
                   </a>
                 </div>
               </div>
            </div>

            <div className="md:col-span-2 space-y-6">
              <div className="bg-yellow-50 rounded-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] border-2 border-slate-900 p-6">
                <h3 className="font-bold text-slate-900 mb-3 flex items-center">
                  <AlertCircle className="h-5 w-5 text-amber-600 mr-2" />
                  Avoid if...
                </h3>
                <ul className="list-disc list-inside text-sm text-slate-700 space-y-2 font-medium">
                   {resultTool.notRecommendedFor.slice(0, 3).map((item, i) => (
                     <li key={i}>{item}</li>
                   ))}
                </ul>
              </div>
              
              <div className="text-center">
                <button 
                  onClick={() => { setStep(0); setAnswers({}); }}
                  className="px-6 py-2 bg-white border-2 border-slate-900 rounded-full font-bold text-slate-900 hover:bg-slate-100"
                >
                  Start over
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Wizard Steps
  const currentStep = steps[step];

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8 flex flex-col items-center">
      
      <div className="w-full max-w-2xl mb-8">
        <div className="h-6 bg-white border-2 border-slate-900 rounded-full overflow-hidden shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
          <div 
            className="h-full bg-blue-500 transition-all duration-500 ease-out border-r-2 border-slate-900"
            style={{ width: `${((step + 1) / steps.length) * 100}%` }}
          ></div>
        </div>
        <div className="flex justify-between mt-2 text-xs text-slate-500 font-bold uppercase tracking-wider">
          <span>Start</span>
          <span>Decision</span>
          <span>Result</span>
        </div>
      </div>

      <div className="w-full max-w-2xl">
        <div className={`text-center mb-8 inline-block w-full py-4 rounded-xl border-2 border-slate-900 ${currentStep.color} shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]`}>
          <h1 className="text-4xl md:text-5xl font-doodle font-bold text-slate-900 leading-tight">
            {currentStep.question}
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {currentStep.options.map((option) => (
            <button
              key={option.value}
              onClick={() => handleOptionSelect(currentStep.id, option.value)}
              className="relative group p-6 bg-white border-2 border-slate-900 rounded-xl hover:shadow-[6px_6px_0px_0px_#2563eb] hover:-translate-y-1 transition-all text-left"
            >
              <h3 className="text-xl font-doodle font-bold text-slate-900 group-hover:text-blue-600">
                {option.label}
              </h3>
              <p className="text-slate-500 text-sm mt-1 font-medium">{option.desc}</p>
              <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity">
                <ArrowRight className="h-5 w-5 text-blue-600" />
              </div>
            </button>
          ))}
        </div>

        <div className="mt-12 text-center">
           <button 
             onClick={() => setIsAiMode(true)}
             className="inline-flex items-center text-sm font-bold text-purple-700 bg-purple-100 px-6 py-3 rounded-full border-2 border-purple-200 hover:border-purple-900 hover:bg-purple-200 transition-colors hover:shadow-[2px_2px_0px_0px_rgba(147,51,234,1)]"
           >
             <Sparkles className="h-4 w-4 mr-2" />
             Or describe your problem to AI
           </button>
        </div>
      </div>
    </div>
  );
};

export default ToolFinder;