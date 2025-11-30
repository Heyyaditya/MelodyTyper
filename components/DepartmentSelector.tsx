import React from 'react';
import { DEPARTMENT_GROUPS } from '../constants';

interface DepartmentSelectorProps {
  selected: string;
  onChange: (dept: string) => void;
}

export const DepartmentSelector: React.FC<DepartmentSelectorProps> = ({ selected, onChange }) => {
  return (
    <div className="w-full max-w-md">
      <label htmlFor="department" className="block text-sm font-medium text-slate-400 mb-2">
        Assign To Department
      </label>
      <div className="relative">
        <select
          id="department"
          value={selected}
          onChange={(e) => onChange(e.target.value)}
          className="block w-full appearance-none bg-slate-700 border border-slate-600 text-white py-3 px-4 pr-8 rounded leading-tight focus:outline-none focus:bg-slate-600 focus:border-indigo-500 transition-colors"
        >
          <option value="" disabled>-- Select a Department --</option>
          {DEPARTMENT_GROUPS.map((group, groupIdx) => (
            <optgroup key={groupIdx} label={group.category}>
              {group.departments.map((dept, idx) => (
                <option key={`${groupIdx}-${idx}`} value={dept}>
                  {dept}
                </option>
              ))}
            </optgroup>
          ))}
        </select>
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-white">
          <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
            <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
          </svg>
        </div>
      </div>
      <p className="text-xs text-slate-500 mt-1">
        Categorize this transcription under an official department.
      </p>
    </div>
  );
};