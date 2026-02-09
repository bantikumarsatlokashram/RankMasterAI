import React, { useState } from 'react';
import { Search, FileText, Globe, Loader2 } from 'lucide-react';

interface AnalysisFormProps {
  onAnalyze: (url: string, content: string, keywords: string) => Promise<void>;
  isLoading: boolean;
}

const AnalysisForm: React.FC<AnalysisFormProps> = ({ onAnalyze, isLoading }) => {
  const [url, setUrl] = useState('');
  const [content, setContent] = useState('');
  const [keywords, setKeywords] = useState('');
  const [activeTab, setActiveTab] = useState<'url' | 'content'>('url');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!url && activeTab === 'url') return;
    onAnalyze(url, content, keywords);
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-slate-100 p-1">
      <div className="flex p-1 bg-slate-100/50 rounded-xl mb-6 mx-4 mt-4 w-fit">
        <button
          type="button"
          onClick={() => setActiveTab('url')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${
            activeTab === 'url' ? 'bg-white shadow-sm text-indigo-600' : 'text-slate-500 hover:text-slate-700'
          }`}
        >
          <Globe className="w-4 h-4" />
          Domain Analysis
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('content')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${
            activeTab === 'content' ? 'bg-white shadow-sm text-indigo-600' : 'text-slate-500 hover:text-slate-700'
          }`}
        >
          <FileText className="w-4 h-4" />
          Content Optimization
        </button>
      </div>

      <form onSubmit={handleSubmit} className="px-6 pb-6 space-y-5">
        <div className="space-y-4">
            <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                    Website URL {activeTab === 'content' && <span className="text-slate-400 font-normal">(Optional for reference)</span>}
                </label>
                <div className="relative">
                    <input
                        type="url"
                        value={url}
                        onChange={(e) => setUrl(e.target.value)}
                        placeholder="https://example.com"
                        className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all outline-none"
                        required={activeTab === 'url'}
                    />
                    <Globe className="absolute left-3 top-3.5 h-5 w-5 text-slate-400" />
                </div>
            </div>

            {activeTab === 'content' && (
                <div className="animate-in fade-in slide-in-from-top-2 duration-300">
                     <label className="block text-sm font-medium text-slate-700 mb-1">
                        Page Content
                    </label>
                    <textarea
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        placeholder="Paste your article draft, blog post, or landing page copy here..."
                        className="w-full p-4 h-48 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all outline-none resize-none font-mono text-sm"
                    />
                </div>
            )}

            <div>
                 <label className="block text-sm font-medium text-slate-700 mb-1">
                    Target Keywords <span className="text-slate-400 font-normal">(Optional)</span>
                </label>
                <input
                    type="text"
                    value={keywords}
                    onChange={(e) => setKeywords(e.target.value)}
                    placeholder="e.g. digital marketing, seo tools, ai analysis"
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all outline-none"
                />
            </div>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white rounded-xl font-semibold shadow-lg shadow-indigo-200 transition-all flex items-center justify-center gap-2 text-lg"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Analyzing SEO Data...
            </>
          ) : (
            <>
              <Search className="w-5 h-5" />
              Analyze Now
            </>
          )}
        </button>
      </form>
    </div>
  );
};

export default AnalysisForm;
