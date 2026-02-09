import React from 'react';
import { SeoResult } from '../types';
import ScoreGauge from './ScoreGauge';
import KeywordTable from './KeywordTable';
import { CheckCircle2, XCircle, AlertTriangle, ArrowRight, Zap, Target, Globe } from 'lucide-react';

interface DashboardProps {
  data: SeoResult;
}

const Dashboard: React.FC<DashboardProps> = ({ data }) => {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      
      {/* Top Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Score Card */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 flex flex-col items-center justify-center relative overflow-hidden">
           <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-400 via-yellow-400 to-green-400" />
           <h2 className="text-lg font-semibold text-slate-800 mb-2">Overall SEO Health</h2>
           <ScoreGauge score={data.overallScore} />
           <p className="text-center text-slate-600 text-sm mt-2 px-4">
             {data.overallScore > 80 ? 'Excellent work! Your content is well optimized.' : 
              data.overallScore > 50 ? 'Good start, but there is room for improvement.' :
              'Significant optimization needed to rank well.'}
           </p>
        </div>

        {/* Niche & Summary Card */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-slate-200 p-6 flex flex-col justify-between">
           <div>
               <div className="flex items-center gap-2 mb-4">
                   <Target className="w-5 h-5 text-indigo-600" />
                   <h2 className="text-lg font-semibold text-slate-800">Niche Analysis</h2>
               </div>
               <div className="mb-4">
                   <span className="bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full text-sm font-medium border border-indigo-100">
                       {data.niche}
                   </span>
               </div>
               <p className="text-slate-600 leading-relaxed">
                   {data.summary}
               </p>
           </div>
           
           <div className="mt-6 pt-6 border-t border-slate-100">
               <h3 className="text-sm font-semibold text-slate-800 mb-3 flex items-center gap-2">
                   <Globe className="w-4 h-4 text-slate-400" />
                   Top Competitors Identified
               </h3>
               <div className="flex flex-wrap gap-2">
                   {data.competitors.map((comp, i) => (
                       <div key={i} className="px-3 py-1.5 bg-slate-100 rounded-lg text-xs font-medium text-slate-600">
                           {comp}
                       </div>
                   ))}
               </div>
           </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          
          {/* Left Column: Keywords & Checks */}
          <div className="xl:col-span-2 space-y-8">
              <KeywordTable keywords={data.keywords} />

              <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                  <div className="bg-slate-50 px-6 py-4 border-b border-slate-100 flex items-center gap-2">
                      <Zap className="h-5 w-5 text-indigo-600" />
                      <h3 className="font-semibold text-slate-800">Technical Checklist</h3>
                  </div>
                  <div className="divide-y divide-slate-100">
                      {data.technicalChecks.map((check) => (
                          <div key={check.id} className="p-4 flex items-start gap-4 hover:bg-slate-50 transition-colors">
                              <div className="mt-0.5">
                                  {check.status === 'pass' && <CheckCircle2 className="w-5 h-5 text-green-500" />}
                                  {check.status === 'fail' && <XCircle className="w-5 h-5 text-red-500" />}
                                  {check.status === 'warning' && <AlertTriangle className="w-5 h-5 text-yellow-500" />}
                              </div>
                              <div>
                                  <h4 className="text-sm font-medium text-slate-900">{check.name}</h4>
                                  <p className="text-sm text-slate-500 mt-1">{check.details}</p>
                              </div>
                          </div>
                      ))}
                  </div>
              </div>
          </div>

          {/* Right Column: Strategy */}
          <div className="xl:col-span-1">
              <div className="bg-indigo-900 rounded-2xl shadow-xl text-white p-6 h-full">
                  <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                      <TrendingUpIcon />
                      Ranking Strategy
                  </h3>
                  <div className="space-y-6">
                      {data.rankingStrategies.map((strategy, idx) => (
                          <div key={idx} className="bg-indigo-800/50 rounded-xl p-4 border border-indigo-700 hover:bg-indigo-800 transition-colors">
                              <div className="flex items-center justify-between mb-2">
                                  <h4 className="font-semibold text-indigo-100 text-sm">{strategy.title}</h4>
                                  <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded-full ${
                                      strategy.impact === 'High' ? 'bg-green-500/20 text-green-300 border border-green-500/30' :
                                      strategy.impact === 'Medium' ? 'bg-yellow-500/20 text-yellow-300 border border-yellow-500/30' :
                                      'bg-slate-500/20 text-slate-300 border border-slate-500/30'
                                  }`}>
                                      {strategy.impact} Impact
                                  </span>
                              </div>
                              <p className="text-sm text-indigo-200/80 leading-snug">
                                  {strategy.description}
                              </p>
                          </div>
                      ))}
                  </div>
                  <div className="mt-8 p-4 bg-indigo-950/50 rounded-lg border border-indigo-800/50">
                      <p className="text-xs text-indigo-300 text-center">
                          AI-Generated recommendations based on current search trends and content analysis.
                      </p>
                  </div>
              </div>
          </div>
      </div>
    </div>
  );
};

// Helper icon
const TrendingUpIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-trending-up"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>
)

export default Dashboard;
