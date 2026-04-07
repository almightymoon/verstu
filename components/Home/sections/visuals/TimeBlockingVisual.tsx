'use client';

export default function TimeBlockingVisual() {
  return (
    <div className="w-full h-full bg-gray-900 rounded-lg p-4 sm:p-5 flex flex-col text-white overflow-hidden">
      {/* Time slots */}
      <div className="flex-1 space-y-2 overflow-y-auto">
        {/* 9 AM - 11:30 AM (empty) */}
        <div className="text-xs text-gray-400 py-0.5">9:00 AM</div>
        <div className="text-xs text-gray-400 py-0.5">10:00 AM</div>
        <div className="text-xs text-gray-400 py-0.5">11:00 AM</div>

        {/* 11:30 AM - 1:00 PM Task */}
        <div className="bg-gray-800 rounded-lg p-3 border border-gray-700">
          <div className="text-xs text-gray-400 mb-1">11:30 - 01:00 pm</div>
          <div className="text-sm font-medium text-white">
            Discuss detailed project plans outlining tasks
          </div>
        </div>

        {/* 1:00 PM - 3:00 PM */}
        <div className="text-xs text-gray-400 py-0.5">1:00 PM</div>
        <div className="text-xs text-gray-400 py-0.5">2:00 PM</div>

        {/* 3:00 PM - 4:00 PM Meeting */}
        <div className="bg-blue-600/20 border border-blue-500/30 rounded-lg p-3">
          <div className="text-xs text-blue-300 mb-1">03:00 - 04:00 pm</div>
          <div className="text-xs text-blue-200 mb-1">Weekly on Monday</div>
          <div className="text-sm font-semibold text-white mb-2">Design meeting</div>
          <div className="text-xs text-gray-300 mb-3">
            Weekly review and refinement of project prototypes.
          </div>
          <button className="w-full bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium py-1.5 rounded mb-2 transition-colors">
            + Join Meeting
          </button>
          <div className="text-xs text-gray-400 mb-1">10 minutes before</div>
          <div className="text-xs text-gray-400 mb-2">8 guests</div>
          <div className="flex items-center space-x-2 text-xs">
            <span className="text-gray-400">Going?</span>
            <button className="px-2 py-0.5 bg-green-600/20 text-green-400 rounded">Yes</button>
            <button className="px-2 py-0.5 bg-gray-700 text-gray-300 rounded">No</button>
            <button className="px-2 py-0.5 bg-gray-700 text-gray-300 rounded">Maybe</button>
          </div>
        </div>
      </div>
    </div>
  );
}

