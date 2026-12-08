'use client';

import React, { useState } from 'react';
import { Search, Sparkles } from 'lucide-react';

export default function OmniSearch() {
  // v0.67.105: the AI Recommendations trigger was a dead <button> with no handler
  // ("Mock AI Suggestion Widget Trigger") — the exact silent-failure class Bobbi
  // flagged. Honest-UI doctrine (v0.67.90 pattern): a control either WORKS or it
  // says it can't yet. Clicking now opens an honest disclosure instead of silence.
  const [showPreviewNote, setShowPreviewNote] = useState(false);

  return (
    <div className="w-full bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between shadow-sm relative z-10">
      <div className="flex-1 max-w-3xl flex items-center bg-gray-50 border border-gray-300 rounded-lg px-4 py-2 focus-within:ring-2 focus-within:ring-blue-500 focus-within:border-transparent transition-all">
        <Search className="w-5 h-5 text-gray-400 mr-3" />
        <input
          type="text"
          placeholder='Try: "Free and clear properties in St. Clair county near waterfront areas"'
          title="Search is not connected in this build — the live data providers land with the pilot."
          aria-label="Property search (preview — not connected in this build)"
          className="w-full bg-transparent border-none outline-none text-gray-800 placeholder-gray-400 text-sm"
        />
      </div>

      <div className="ml-6 flex items-center space-x-4 relative">
        <button
          onClick={() => setShowPreviewNote((v) => !v)}
          aria-expanded={showPreviewNote}
          className="flex items-center space-x-2 bg-purple-50 hover:bg-purple-100 border border-purple-200 px-4 py-2 rounded-lg transition-colors group"
        >
            <Sparkles className="w-4 h-4 text-purple-600 group-hover:animate-pulse" />
            <span className="text-sm font-semibold text-purple-700">AI Recommendations</span>
        </button>
        {showPreviewNote && (
          <div className="absolute right-0 top-full mt-2 w-80 rounded-lg border border-purple-200 bg-white p-4 shadow-lg z-20 text-left">
            <p className="text-sm font-semibold text-gray-900">Preview surface — not connected yet</p>
            <p className="mt-1 text-xs text-gray-600 leading-relaxed">
              The recommendation engine needs the live skip-trace and MLS data providers
              (owner-level Tier-1 keys). Until then this button opens this notice instead of
              pretending to work.
            </p>
            <button
              onClick={() => setShowPreviewNote(false)}
              className="mt-2 text-xs font-semibold text-purple-700 hover:text-purple-900"
            >
              Close
            </button>
          </div>
        )}
      </div>
    </div>
  );
}