'use client';

export default function TeamPlannerVisual() {
  return (
    <div className="w-full h-full bg-white rounded-lg p-4 sm:p-5 flex flex-col">
      {/* Header */}
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Today</h3>
      </div>

      {/* Tasks by priority */}
      <div className="flex-1 space-y-4 overflow-hidden">
        {/* High Priority */}
        <div>
          <div className="text-xs font-semibold text-red-600 mb-2">High</div>
          <div className="bg-gray-50 rounded-lg p-3 border border-gray-200">
            <div className="text-sm text-gray-900 font-medium mb-1">
              Implement new features according to project requirements
            </div>
            <div className="flex items-center space-x-3 mt-2 text-xs text-gray-500">
              <span>Apr 9</span>
              <div className="flex items-center space-x-1">
                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z" clipRule="evenodd" />
                </svg>
                <span>2</span>
              </div>
              <div className="flex items-center space-x-1">
                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" clipRule="evenodd" />
                </svg>
                <span>1</span>
              </div>
            </div>
          </div>
        </div>

        {/* Medium Priority */}
        <div>
          <div className="text-xs font-semibold text-orange-600 mb-2">Medium</div>
          <div className="bg-gray-50 rounded-lg p-3 border border-gray-200">
            <div className="text-sm text-gray-900 font-medium mb-1">
              Code Review & MVP Testing
            </div>
            <div className="flex items-center space-x-3 mt-2 text-xs text-gray-500">
              <span>Apr 10</span>
              <div className="flex items-center space-x-1">
                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z" clipRule="evenodd" />
                </svg>
                <span>1</span>
              </div>
              <div className="flex items-center space-x-1">
                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
                </svg>
                <span>2</span>
              </div>
            </div>
          </div>
        </div>

        {/* Low Priority */}
        <div>
          <div className="text-xs font-semibold text-blue-600 mb-2">Low</div>
          <div className="bg-gray-50 rounded-lg p-3 border border-gray-200">
            <div className="text-sm text-gray-900 font-medium">
              Create microinteraction flow
            </div>
          </div>
        </div>
      </div>

      {/* Create New Task */}
      <div className="mt-4 pt-4 border-t border-gray-200">
        <input
          type="text"
          placeholder="What is the task?"
          className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-900 placeholder-gray-400 outline-none focus:border-gray-300"
          readOnly
        />
        <div className="mt-2">
          <span className="inline-block px-2 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded">
            UI Design
          </span>
        </div>
      </div>
    </div>
  );
}

