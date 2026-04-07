'use client';

export default function NotificationsVisual() {
  return (
    <div className="w-full h-full bg-gradient-to-br from-gray-50 to-white rounded-lg flex items-center justify-center relative overflow-hidden">
      {/* Concentric rings */}
      <div className="absolute inset-0 flex items-center justify-center">
        {/* Outer ring - orange */}
        <div className="absolute w-32 h-32 sm:w-40 sm:h-40 rounded-full border-[3px] border-orange-400/40" />
        {/* Middle ring - purple */}
        <div className="absolute w-24 h-24 sm:w-32 sm:h-32 rounded-full border-[3px] border-purple-400/50" />
        {/* Inner ring - blue */}
        <div className="absolute w-16 h-16 sm:w-24 sm:h-24 rounded-full border-[3px] border-blue-400/60" />
      </div>

      {/* Bell icon with badge */}
      <div className="relative z-10 flex items-center justify-center">
        <div className="relative">
          {/* Bell icon */}
          <svg
            className="w-12 h-12 sm:w-16 sm:h-16 text-gray-800"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25-2.5 9.5-2.5 9.5h19s-2.5-4.25-2.5-9.5c0-3.87-3.13-7-7-7zm0 2c2.76 0 5 2.24 5 5 0 4.67 1.5 7.5 2.5 7.5h-15c1-0 2.5-2.83 2.5-7.5 0-2.76 2.24-5 5-5zm-1 15h2v2h-2v-2z" />
          </svg>
          
          {/* Notification badge */}
          <div className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center border-2 border-white shadow-lg">
            26
          </div>
        </div>
      </div>
    </div>
  );
}

