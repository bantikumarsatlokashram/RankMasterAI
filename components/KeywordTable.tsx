import React from 'react';
import { KeywordData } from '../types';
import { TrendingUp, BarChart2, AlertCircle } from 'lucide-react';

interface KeywordTableProps {
  keywords: KeywordData[];
}

const KeywordTable: React.FC<KeywordTableProps> = ({ keywords }) => {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      <div className="bg-slate-50 px-6 py-4 border-b border-slate-100 flex items-center gap-2">
        <TrendingUp className="h-5 w-5 text-indigo-600" />
        <h3 className="font-semibold text-slate-800">Keyword Opportunities</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-600">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500">
            <tr>
              <th className="px-6 py-3 font-semibold">Keyword Term</th>
              <th className="px-6 py-3 font-semibold">Search Volume</th>
              <th className="px-6 py-3 font-semibold">Difficulty</th>
              <th className="px-6 py-3 font-semibold text-right">Relevance</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {keywords.map((kw, idx) => (
              <tr key={idx} className="hover:bg-slate-50/50 transition-colors">
                <td className="px-6 py-4 font-medium text-slate-900">{kw.term}</td>
                <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        kw.volume === 'High' ? 'bg-green-100 text-green-700' :
                        kw.volume === 'Medium' ? 'bg-blue-100 text-blue-700' :
                        'bg-slate-100 text-slate-600'
                    }`}>
                        {kw.volume}
                    </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <div className="h-1.5 w-16 rounded-full bg-slate-200 overflow-hidden">
                      <div 
                        className={`h-full rounded-full ${
                            kw.difficulty === 'High' ? 'bg-red-500 w-full' :
                            kw.difficulty === 'Medium' ? 'bg-yellow-500 w-2/3' :
                            'bg-green-500 w-1/3'
                        }`}
                      />
                    </div>
                    <span className="text-xs">{kw.difficulty}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-right">
                    {(kw.relevance * 100).toFixed(0)}%
                </td>
              </tr>
            ))}
            {keywords.length === 0 && (
                <tr>
                    <td colSpan={4} className="px-6 py-8 text-center text-slate-400">
                        No keywords found. Try refining your analysis.
                    </td>
                </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default KeywordTable;
