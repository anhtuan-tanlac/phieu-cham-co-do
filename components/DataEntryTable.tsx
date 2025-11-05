import React from 'react';
import type { Scores, ScoreCategory } from '../types';
import { DataRow } from './DataRow';

interface ScoringTableProps {
  scores: Scores;
  onScoreChange: (category: ScoreCategory, dayIndex: number, value: string) => void;
  totals: (number | string)[];
}

const tableData = [
    {
        category: 'hygiene',
        title: 'Vệ sinh',
        maxPoints: 2,
        specifics: 'Giặt khăn lau bảng, có lọ hoa: 0.5đ\nBàn ghế ngay ngắn: 0.5đ',
        deductions: 'Thiếu 01 mục trừ: 0.5đ\nKhông dọn dẹp, vệ sinh, chăm sóc, trồng bổ sung hoa thuốc khu vực phân công trừ: 1đ',
    },
    {
        category: 'lessonReview',
        title: 'Chất lượng truy bài',
        maxPoints: 5,
        specifics: 'Sĩ số đủ: 1 điểm\nTrật tự truy bài: 3 điểm\nCó đầy đủ đồ dùng học tập: Sách, vở ghi bài, bút, thước kẻ, máy tính, giấy nháp, giấy kiểm tra,...: 1 điểm',
        deductions: 'Vắng: 1 h/s trừ 0.5đ, đi học muộn trừ 0.5đ/1hs\nKhông có ý thức truy bài, nói chuyện riêng, ra ngoài, đi trong giờ truy bài, vi phạm mỗi lỗi trừ 0.5đ\nTừ đến 3 hs thiếu một trong các đồ dùng trên trừ 0.5 điểm. Nếu 4 hs trở lên vi phạm trừ 1 điểm.',
    },
    {
        category: 'discipline',
        title: 'Chấp hành nội quy, quy định',
        maxPoints: 3,
        specifics: 'Mặc đồng phục: 2 điểm\nCó ảnh Bác, sơ đồ lớp, lọ hoa,: 1 điểm.',
        deductions: 'Nếu 1 học sinh không mặc đồng phục, mặc không đúng quy định trừ 0.5 điểm, từ 2 đến 4 hs trở lên vi phạm trừ 2 điểm.\nThiếu mỗi mục trừ 0.5đ.\nRiêng ngày thứ 5 kiểm tra số lượng ghế ngồi các lớp. Thiếu 01 cái trừ 0.5 điểm. Từ 04 cái trở lên trừ 2 điểm.',
    },
];

const weekdays = ['Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6'];

export const DataEntryTable: React.FC<ScoringTableProps> = ({ scores, onScoreChange, totals }) => {
  return (
    <div className="overflow-x-auto shadow-md sm:rounded-lg">
      <table className="w-full text-sm text-left text-slate-600">
        <thead className="text-xs text-slate-700 uppercase bg-slate-100">
          <tr>
            <th scope="col" className="px-3 py-3 w-[4%] text-center font-semibold tracking-wider border-b-2 border-slate-200">TT</th>
            <th scope="col" className="px-3 py-3 w-[15%] text-center font-semibold tracking-wider border-b-2 border-slate-200">Tên/Điểm</th>
            <th scope="col" className="px-3 py-3 w-[27%] text-center font-semibold tracking-wider border-b-2 border-slate-200">Cụ thể</th>
            <th scope="col" className="px-3 py-3 w-[27%] text-center font-semibold tracking-wider border-b-2 border-slate-200">Trừ điểm</th>
            {weekdays.map(day => (
              <th key={day} scope="col" className="px-2 py-3 w-[5.4%] text-center font-semibold tracking-wider border-b-2 border-slate-200">{day}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {tableData.map((data, index) => (
             <DataRow
                key={data.category}
                index={index + 1}
                title={`${data.title} (${data.maxPoints} điểm)`}
                specifics={data.specifics}
                deductions={data.deductions}
                scores={scores[data.category as ScoreCategory]}
                onScoreChange={(dayIndex, value) => onScoreChange(data.category as ScoreCategory, dayIndex, value)}
             />
          ))}
          <tr className="bg-slate-100 font-bold text-slate-800">
            <td colSpan={4} className="px-4 py-3 text-center uppercase tracking-wider">Tổng điểm</td>
            {totals.map((total, index) => (
              <td key={index} className="px-3 py-3 text-center">
                {total}
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </div>
  );
};