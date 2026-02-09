import React, { useState } from 'react';
import Navbar from './components/Navbar';
import AnalysisForm from './components/AnalysisForm';
import Dashboard from './components/Dashboard';
import { analyzeSeo } from './services/geminiService';
import { SeoResult } from './types';

const App: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<SeoResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async (url: string, content: string, keywords: string) => {
    setLoading(true);
    setError(null);
    setResult(null);
    
    try {
      const data = await analyzeSeo(url, content, keywords);
      setResult(data);
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred during analysis.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans pb-20">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        
        {/* Input Section */}
        <div className="max-w-4xl mx-auto mb-16 relative z-10">
          <AnalysisForm onAnalyze={handleAnalyze} isLoading={loading} />
          
          {/* Error Message */}
          {error && (
            <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm text-center animate-in fade-in slide-in-from-top-2">
              {error}
            </div>
          )}
        </div>

        {/* Results Section */}
        {result && (
            <div id="results">
                <Dashboard data={result} />
            </div>
        )}

        {/* Empty State / Features Preview */}
        {!result && !loading && !error && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20 opacity-50 grayscale hover:grayscale-0 transition-all duration-700">
                {[
                    { title: "Deep Content Analysis", desc: "Our AI reads your content like a search engine to find semantic gaps." },
                    { title: "Competitor Intelligence", desc: "Identify who ranks above you and exactly why they are winning." },
                    { title: "Actionable Roadmap", desc: "Get a step-by-step checklist to improve your technical and on-page SEO." }
                ].map((feature, idx) => (
                    <div key={idx} className="p-6 bg-white border border-slate-200 rounded-xl">
                        <h3 className="font-semibold text-slate-900 mb-2">{feature.title}</h3>
                        <p className="text-slate-500 text-sm">{feature.desc}</p>
                    </div>
                ))}
            </div>
        )}
      </main>
    </div>
  );
};

export default App;