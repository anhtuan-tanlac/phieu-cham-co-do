
import React from 'react';
import { CLASS_LIST } from '../constants';

interface ClassSelectorProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  name: string;
}

export const ClassSelector: React.FC<ClassSelectorProps> = ({ value, onChange, name }) => {
  return (
    <select
      name={name}
      value={value}
      onChange={onChange}
      className="px-3 py-2 text-slate-900 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500"
    >
      {CLASS_LIST.map(className => (
        <option key={className} value={className}>
          {className}
        </option>
      ))}
    </select>
  );
};
