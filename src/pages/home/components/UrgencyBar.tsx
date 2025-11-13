
import { useState, useEffect } from 'react';

export default function UrgencyBar() {
  const [daysLeft, setDaysLeft] = useState(0);

  useEffect(() => {
    const targetDate = new Date('2026-04-01');
    const today = new Date();
    const diffTime = targetDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    setDaysLeft(diffDays > 0 ? diffDays : 0);
  }, []);

  return (
    <div className="bg-gradient-to-r from-red-600 to-orange-600 text-white py-3 px-4 fixed bottom-0 left-0 right-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-sm md:text-base font-semibold">
          <i className="ri-time-line text-xl"></i>
          <span>次回開講まで残り<strong className="text-2xl mx-2">{daysLeft}</strong>日（2026年4月1日スタート）</span>
        </div>
        <button className="bg-white text-red-600 px-6 py-2 rounded-full font-bold text-sm md:text-base hover:bg-gray-100 transition-all whitespace-nowrap shadow-md hover:shadow-lg transform hover:scale-105">
          今すぐ無料相談を予約する
        </button>
      </div>
    </div>
  );
}