import React from 'react';
import type { DailyViolation, ViolationsLog } from '../types';

interface ViolationLogTableProps {
  violations: ViolationsLog;
  onViolationChange: (day: string, field: keyof DailyViolation, value: string) => void;
}

const violationWeekdays = ['Thứ 6', 'Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5'];

export const ViolationLogTable: React.FC<ViolationLogTableProps> = ({ violations, onViolationChange }) => {
  return (
    <div className="overflow-x-auto shadow-md sm:rounded-lg">
      <table className="w-full text-sm text-left text-slate-600">
        <thead className="text-xs text-slate-800 uppercase bg-slate-100">
          <tr>
            <th scope="col" className="px-6 py-3 w-[25%] font-semibold tracking-wider border-b-2 border-slate-200">Thứ, ngày</th>
            <th scope="col" className="px-6 py-3 w-[55%] font-semibold tracking-wider border-b-2 border-slate-200">Lỗi vi phạm</th>
            <th scope="col" className="px-6 py-3 w-[20%] text-center font-semibold tracking-wider border-b-2 border-slate-200">Điểm trừ</th>
          </tr>
        </thead>
        <tbody>
          {violationWeekdays.map((day) => {
            const violation = violations[day] || { description: '', points: '' };
            return (
              <tr key={day} className="border-b border-slate-200 odd:bg-white even:bg-slate-50 hover:bg-slate-100 align-top transition-colors duration-200">
                <td className="px-6 py-4 font-medium text-slate-900">{day}</td>
                <td className="px-6 py-4">
                  <textarea
                    value={violation.description}
                    onChange={(e) => onViolationChange(day, 'description', e.target.value)}
                    placeholder="Mô tả các lỗi vi phạm"
                    rows={2}
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 transition"
                    aria-label={`Lỗi vi phạm cho ${day}`}
                  />
                </td>
                <td className="px-6 py-4">
                  <input
                    type="text"
                    inputMode="decimal"
                    value={violation.points}
                    onChange={(e) => onViolationChange(day, 'points', e.target.value)}
                    placeholder="Điểm"
                    className="w-full text-center px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 transition"
                    aria-label={`Điểm trừ cho ${day}`}
                  />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};
