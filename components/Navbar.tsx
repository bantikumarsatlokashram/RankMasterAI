import React from 'react';
import { BarChart3 } from 'lucide-react';

const Navbar: React.FC = () => {
  return (
    <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="bg-indigo-600 p-1.5 rounded-lg">
                <BarChart3 className="h-6 w-6 text-white" />
            </div>
            <span className="font-bold text-xl text-slate-900 tracking-tight">RankMaster<span className="text-indigo-600">AI</span></span>
          </div>
          <div className="flex items-center gap-4">
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;