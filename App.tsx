import React, { useState, useMemo, useCallback, useEffect } from 'react';
import { DataEntryTable } from './components/DataEntryTable';
import { ViolationLogTable } from './components/ViolationLogTable';
import { ClassSelector } from './components/ClassSelector';
import { CLASS_LIST } from './constants';
import type { Scores, ScoreCategory, ViolationsLog, DailyViolation } from './types';

const STORAGE_KEY = 'chamDiemCdoDoData';

const initialScores: Scores = {
  hygiene: ['', '', '', '', ''],
  lessonReview: ['', '', '', '', ''],
  discipline: ['', '', '', '', ''],
};

const initialViolations: ViolationsLog = {
  'Thứ 6': { description: '', points: '' },
  'Thứ 2': { description: '', points: '' },
  'Thứ 3': { description: '', points: '' },
  'Thứ 4': { description: '', points: '' },
  'Thứ 5': { description: '', points: '' },
};

// Function to load state from localStorage
const loadState = () => {
  try {
    const savedStateJSON = localStorage.getItem(STORAGE_KEY);
    if (savedStateJSON) {
      const savedState = JSON.parse(savedStateJSON);
      return {
        scores: savedState.scores || initialScores,
        violations: savedState.violations || initialViolations,
        chiDoan: savedState.chiDoan || CLASS_LIST[0],
        startDate: savedState.startDate || '',
        endDate: savedState.endDate || '',
      };
    }
  } catch (error) {
    console.error("Failed to load state from localStorage:", error);
  }
  // Return default initial state if nothing is saved or an error occurs
  return {
    scores: initialScores,
    violations: initialViolations,
    chiDoan: CLASS_LIST[0],
    startDate: '',
    endDate: '',
  };
};


const App: React.FC = () => {
  const [scores, setScores] = useState<Scores>(loadState().scores);
  const [violations, setViolations] = useState<ViolationsLog>(loadState().violations);
  const [chiDoan, setChiDoan] = useState(loadState().chiDoan);
  const [startDate, setStartDate] = useState(loadState().startDate);
  const [endDate, setEndDate] = useState(loadState().endDate);

  // Effect to save state to localStorage on any data change.
  useEffect(() => {
    const stateToSave = {
      scores,
      violations,
      chiDoan,
      startDate,
      endDate,
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(stateToSave));
  }, [scores, violations, chiDoan, startDate, endDate]);


  const handleScoreChange = useCallback((category: ScoreCategory, dayIndex: number, value: string) => {
    // Allow numbers, and only one comma or dot as a decimal separator.
    const validDecimalRegex = /^[0-9]*([,.])?[0-9]*$/;

    if (value === '' || validDecimalRegex.test(value)) {
      setScores(prevScores => {
        const newCategoryScores = [...prevScores[category]];
        newCategoryScores[dayIndex] = value;
        return { ...prevScores, [category]: newCategoryScores };
      });
    }
  }, []);
  
  const handleClassChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setChiDoan(e.target.value);
  }

  const handleViolationChange = useCallback((day: string, field: keyof DailyViolation, value: string) => {
    if (field === 'points') {
      const validDecimalRegex = /^[0-9]*([,.])?[0-9]*$/;
      if (value !== '' && !validDecimalRegex.test(value)) {
        return; // Don't update if not a valid number format
      }
    }

    setViolations(prev => ({
      ...prev,
      [day]: {
        ...prev[day],
        [field]: value,
      },
    }));
  }, []);


  const totals = useMemo(() => {
    const dailyTotals: number[] = Array(5).fill(0);
    (Object.keys(scores) as ScoreCategory[]).forEach(category => {
      scores[category].forEach((score, index) => {
        // Replace comma with dot for correct parsing and handle empty strings.
        const sanitizedScore = (score || '').replace(',', '.');
        dailyTotals[index] += parseFloat(sanitizedScore) || 0;
      });
    });

    // Format totals to a maximum of 2 decimal places to avoid floating point inaccuracies.
    return dailyTotals.map(total => {
        // Use Number() to remove trailing zeros from toFixed()
        return Number(total.toFixed(2));
    });
  }, [scores]);

  return (
    <div className="min-h-screen bg-slate-100 flex items-start justify-center p-4 sm:p-6 lg:p-8">
      <main className="w-full max-w-7xl mx-auto bg-white p-6 rounded-lg shadow-lg">
        <header className="text-center mb-6 border-b pb-4">
          <h1 className="text-2xl font-bold text-slate-800 uppercase">Bazem Chấm Điểm Cờ Đỏ Tuần</h1>
          <div className="flex flex-wrap justify-center items-center gap-4 mt-4 text-sm">
            <div className="flex items-center gap-2">
              <label htmlFor="start-date">Từ ngày:</label>
              <input id="start-date" type="date" value={startDate} onChange={e => setStartDate(e.target.value)} className="border rounded px-2 py-1"/>
            </div>
            <div className="flex items-center gap-2">
              <label htmlFor="end-date">đến ngày:</label>
              <input id="end-date" type="date" value={endDate} onChange={e => setEndDate(e.target.value)} className="border rounded px-2 py-1"/>
            </div>
            <div className="flex items-center gap-2">
               <label htmlFor="chiDoan" className="font-medium">Chi đoàn:</label>
               <ClassSelector name="chiDoan" value={chiDoan} onChange={handleClassChange} />
            </div>
          </div>
        </header>
        
        <DataEntryTable 
            scores={scores} 
            onScoreChange={handleScoreChange}
            totals={totals}
        />

        <div className="mt-8">
          <h2 className="text-xl font-bold text-slate-700 mb-4 text-center uppercase">Bảng Ghi Lỗi Vi Phạm</h2>
          <ViolationLogTable 
            violations={violations}
            onViolationChange={handleViolationChange}
          />
        </div>

        <footer className="mt-8 pt-4 border-t text-sm">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                    <div className="flex items-center gap-2 mb-4">
                        <span className="font-bold">Điểm trung bình cả tuần do cờ đỏ tính:</span>
                        <div className="border-b border-dotted flex-grow"></div>
                    </div>
                     <div className="flex items-center gap-2">
                        <span className="font-bold">Điểm trung bình của lớp trực tuần tính:</span>
                        <div className="border-b border-dotted flex-grow"></div>
                    </div>
                </div>
                 <div className="flex flex-col items-center">
                    <span className="font-bold">Chữ kí</span>
                    <div className="w-48 h-12 mt-2"></div>
                </div>
            </div>
        </footer>

      </main>
    </div>
  );
}

export default App;