'use client';

export default function KeyboardShortcutsVisual() {
  return (
    <div className="w-full h-full relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 flex items-center justify-center overflow-hidden">
      {/* Blurred keyboard background */}
      <div className="absolute inset-0 opacity-10 blur-sm">
        <div className="absolute inset-0 flex flex-col items-center justify-center space-y-1.5 scale-75">
          {[0, 1, 2, 3].map((row) => (
            <div key={row} className="flex space-x-1">
              {['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'].map((key, i) => (
                <div
                  key={i}
                  className="w-6 h-6 bg-white/20 rounded text-white/40 text-[10px] flex items-center justify-center"
                >
                  {key}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Command palette popup */}
      <div className="relative z-10 bg-gray-800 rounded-lg shadow-2xl border border-gray-700 w-[85%] max-w-sm overflow-hidden">
        {/* Search bar */}
        <div className="px-4 py-3 border-b border-gray-700">
          <div className="flex items-center space-x-2">
            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="Run command..."
              className="flex-1 bg-transparent text-white placeholder-gray-500 text-sm outline-none"
              readOnly
            />
          </div>
        </div>

        {/* Actions list */}
        <div className="py-2">
          <div className="px-4 py-1.5 text-xs text-gray-500 uppercase tracking-wider font-semibold">
            ACTIONS
          </div>
          <div className="px-2">
            <div className="px-2 py-2 hover:bg-gray-700/50 rounded cursor-pointer flex items-center justify-between">
              <div className="text-white text-sm">Mark Task as Done</div>
              <div className="text-gray-400 text-xs">V</div>
            </div>
            <div className="px-2 py-2 hover:bg-gray-700/50 rounded cursor-pointer flex items-center justify-between">
              <div className="text-white text-sm">Open To Do List</div>
              <div className="text-gray-400 text-xs">B</div>
            </div>
            <div className="px-2 py-2 hover:bg-gray-700/50 rounded cursor-pointer flex items-center justify-between">
              <div className="text-white text-sm">Switch to Timeline View</div>
              <div className="text-gray-400 text-xs">M</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

