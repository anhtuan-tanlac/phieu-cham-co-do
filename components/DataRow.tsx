import React from 'react';

interface DataRowProps {
  index: number;
  title: string;
  specifics: string;
  deductions: string;
  scores: string[];
  onScoreChange: (dayIndex: number, value: string) => void;
}

export const DataRow: React.FC<DataRowProps> = React.memo(({ index, title, specifics, deductions, scores, onScoreChange }) => {
  return (
    <tr className="border-b border-slate-200 odd:bg-white even:bg-slate-50 hover:bg-slate-100 align-top transition-colors duration-200">
      <td className="px-3 py-3 text-center font-medium text-slate-800">{index}</td>
      <td className="px-3 py-3 font-medium text-slate-800">{title}</td>
      <td className="px-3 py-3 whitespace-pre-wrap text-slate-600">{specifics}</td>
      <td className="px-3 py-3 whitespace-pre-wrap text-slate-600">{deductions}</td>
      {scores.map((score, dayIndex) => (
        <td key={dayIndex} className="p-2 align-middle">
          <input
            type="text"
            inputMode="decimal"
            value={score}
            onChange={(e) => onScoreChange(dayIndex, e.target.value)}
            className="w-full text-center p-2 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 transition"
            aria-label={`Điểm cho ${title} ngày thứ ${dayIndex + 2}`}
          />
        </td>
      ))}
    </tr>
  );
});