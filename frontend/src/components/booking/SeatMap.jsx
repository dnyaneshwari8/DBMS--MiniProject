import React from 'react';
import { motion } from 'framer-motion';

const SeatMap = ({ rows = 8, cols = 12, selectedSeats = [], onSeatClick, bookedSeats = [] }) => {
  const rowLabels = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

  const renderSeats = () => {
    const seatGrid = [];
    for (let r = 0; r < rows; r++) {
      const rowSeats = [];
      for (let c = 1; c <= cols; c++) {
        const seatId = `${rowLabels[r]}${c}`;
        const isSelected = selectedSeats.includes(seatId);
        const isBooked = bookedSeats.includes(seatId);
        const isVIP = r < 2; // Top 2 rows are VIP

        rowSeats.push(
          <motion.div
            key={seatId}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => !isBooked && onSeatClick(seatId)}
            className={`
              w-8 h-8 md:w-10 md:h-10 rounded-t-lg flex items-center justify-center text-[10px] font-bold cursor-pointer
              seat transition-all duration-300
              ${isBooked ? 'booked bg-slate-800 text-slate-600' : 
                isSelected ? 'selected bg-indigo-500 text-white shadow-[0_0_15px_rgba(99,102,241,0.5)]' : 
                isVIP ? 'bg-amber-500/20 text-amber-500 border border-amber-500/30 hover:bg-amber-500/40' :
                'bg-slate-700 text-slate-400 hover:bg-slate-600 hover:text-slate-200'}
            `}
            title={isBooked ? 'Already booked' : isVIP ? `VIP Seat ${seatId}` : `Seat ${seatId}`}
          >
            {c}
          </motion.div>
        );
      }
      seatGrid.push(
        <div key={r} className="flex items-center justify-center gap-2 mb-2">
          <div className="w-6 text-slate-500 font-mono text-sm">{rowLabels[r]}</div>
          <div className="flex gap-2">
            {rowSeats}
          </div>
          <div className="w-6 text-slate-500 font-mono text-sm">{rowLabels[r]}</div>
        </div>
      );
    }
    return seatGrid;
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-4 md:p-8 bg-slate-900/50 rounded-3xl border border-slate-800 backdrop-blur-xl">
      {/* Screen Visualization */}
      <div className="relative mb-16">
        <div className="h-1 w-3/4 mx-auto bg-gradient-to-r from-transparent via-indigo-500 to-transparent shadow-[0_0_20px_rgba(99,102,241,0.8)]"></div>
        <div className="screen-curve mt-1"></div>
        <div className="text-center text-slate-500 text-xs font-bold tracking-[0.2em] uppercase mt-2">Screen this way</div>
      </div>

      {/* Seat Grid */}
      <div className="overflow-x-auto pb-4 custom-scrollbar">
        <div className="min-w-[600px]">
          {renderSeats()}
        </div>
      </div>

      {/* Legend */}
      <div className="mt-12 flex flex-wrap justify-center gap-6 text-sm border-t border-slate-800 pt-8">
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded-t-sm bg-slate-700"></div>
          <span className="text-slate-400">Available</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded-t-sm bg-indigo-500 shadow-[0_0_10px_rgba(99,102,241,0.5)]"></div>
          <span className="text-slate-400">Selected</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded-t-sm bg-slate-800"></div>
          <span className="text-slate-400">Occupied</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded-t-sm border border-amber-500/50 bg-amber-500/10"></div>
          <span className="text-slate-400">VIP (Premium)</span>
        </div>
      </div>
    </div>
  );
};

export default SeatMap;
