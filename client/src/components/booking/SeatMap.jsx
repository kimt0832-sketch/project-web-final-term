'use client';

const ROWS = ['A', 'B', 'C', 'D', 'E', 'F', 'G'];

export default function SeatMap({ occupiedSeats = [], selectedSeats = [], onToggleSeat }) {
  const renderSeatButton = (seatId) => {
    const isOccupied = occupiedSeats.includes(seatId);
    const isSelected = selectedSeats.includes(seatId);

    let seatStyle =
      'border border-[#F84464]/50 bg-transparent text-gray-300 hover:border-[#F84464] hover:text-white';
    if (isOccupied) {
      seatStyle = 'cursor-not-allowed border-white/10 bg-white/10 text-gray-500';
    } else if (isSelected) {
      seatStyle = 'border-[#F84464] bg-[#F84464] font-semibold text-white shadow-md shadow-[#F84464]/30';
    }

    return (
      <button
        key={seatId}
        type="button"
        disabled={isOccupied}
        onClick={() => onToggleSeat(seatId)}
        className={`h-7 w-7 rounded text-[10px] transition ${seatStyle}`}
      >
        {seatId}
      </button>
    );
  };

  const renderSeatBlock = (rowList, startCol, endCol) => (
    <div className="space-y-2">
      {rowList.map((row) => (
        <div key={row} className="flex gap-1.5">
          {Array.from({ length: endCol - startCol + 1 }, (_, i) => {
            const seatId = `${row}${startCol + i}`;
            return renderSeatButton(seatId);
          })}
        </div>
      ))}
    </div>
  );

  return (
    <div className="flex flex-col items-center overflow-x-auto py-4">
      <div className="mb-10 w-full max-w-xl text-center">
        <div className="mx-auto h-2 w-4/5 rounded-t-full bg-gradient-to-r from-transparent via-[#F84464] to-transparent shadow-[0_8px_25px_rgba(248,68,100,0.65)]" />
        <p className="mt-3 text-[11px] tracking-widest text-gray-400 uppercase">SCREEN SIDE</p>
      </div>

      <div className="mb-6">{renderSeatBlock(['A', 'B'], 1, 9)}</div>

      <div className="mb-6 flex gap-10">
        {renderSeatBlock(['C', 'D'], 1, 9)}
        {renderSeatBlock(['C', 'D'], 10, 18)}
      </div>

      <div className="flex gap-10">
        {renderSeatBlock(['E', 'F', 'G'], 1, 9)}
        {renderSeatBlock(['E', 'F', 'G'], 10, 18)}
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-xs text-gray-400">
        <span className="flex items-center gap-2">
          <span className="h-3.5 w-3.5 rounded border border-[#F84464]/50" /> Ghế trống
        </span>
        <span className="flex items-center gap-2">
          <span className="h-3.5 w-3.5 rounded bg-[#F84464]" /> Đang chọn
        </span>
        <span className="flex items-center gap-2">
          <span className="h-3.5 w-3.5 rounded bg-white/10" /> Đã bán
        </span>
      </div>
    </div>
  );
}