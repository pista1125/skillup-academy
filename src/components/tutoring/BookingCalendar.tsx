import React, { useState, useEffect } from 'react';
import {
  format,
  addMonths,
  subMonths,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  isSameMonth,
  isSameDay,
  isBefore,
  startOfDay
} from 'date-fns';
import { hu } from 'date-fns/locale';
import { ChevronLeft, ChevronRight, Clock, CheckCircle2, Loader2 } from 'lucide-react';
import { DEFAULT_TIME_SLOTS, getBookedSlotsForDate } from '@/services/bookingService';

interface BookingCalendarProps {
  selectedDate: Date | null;
  onSelectDate: (date: Date) => void;
  selectedTimeSlot: string | null;
  onSelectTimeSlot: (slot: string) => void;
}

/** Világos havi naptár + a kiválasztott nap szabad idősávjai (a foglaltak áthúzva). */
export const BookingCalendar: React.FC<BookingCalendarProps> = ({
  selectedDate,
  onSelectDate,
  selectedTimeSlot,
  onSelectTimeSlot,
}) => {
  const today = startOfDay(new Date());
  const [currentMonth, setCurrentMonth] = useState<Date>(() => selectedDate ?? new Date());
  const [bookedSlots, setBookedSlots] = useState<string[]>([]);
  const [loadingSlots, setLoadingSlots] = useState<boolean>(false);

  const handlePrevMonth = () => {
    const prev = subMonths(currentMonth, 1);
    // a mai hónapnál korábbra nem lapozunk
    if (!isBefore(endOfMonth(prev), today)) {
      setCurrentMonth(prev);
    }
  };

  const handleNextMonth = () => {
    setCurrentMonth(addMonths(currentMonth, 1));
  };

  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(monthStart);
  const calendarStart = startOfWeek(monthStart, { weekStartsOn: 1 }); // hétfővel kezdődik
  const calendarEnd = endOfWeek(monthEnd, { weekStartsOn: 1 });
  const calendarDays = eachDayOfInterval({ start: calendarStart, end: calendarEnd });

  // A kiválasztott nap foglalt idősávjai (a getBookedSlots function-ön át)
  useEffect(() => {
    if (selectedDate) {
      const dateStr = format(selectedDate, 'yyyy-MM-dd');
      setLoadingSlots(true);
      getBookedSlotsForDate(dateStr)
        .then((slots) => setBookedSlots(slots))
        .finally(() => setLoadingSlots(false));
    }
  }, [selectedDate]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-start">
      {/* Havi naptár */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 p-4 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-black text-slate-800 dark:text-slate-100">
            {format(currentMonth, 'yyyy. MMMM', { locale: hu })}
          </h3>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={handlePrevMonth}
              disabled={isBefore(endOfMonth(subMonths(currentMonth, 1)), today)}
              className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              title="Előző hónap"
            >
              <ChevronLeft className="w-4 h-4 text-slate-600" />
            </button>
            <button
              type="button"
              onClick={handleNextMonth}
              className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              title="Következő hónap"
            >
              <ChevronRight className="w-4 h-4 text-slate-600" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-7 text-center text-[10px] font-black uppercase tracking-wide text-slate-400">
          {['h', 'k', 'sze', 'cs', 'p', 'szo', 'v'].map((d) => <div key={d}>{d}</div>)}
        </div>

        <div className="grid grid-cols-7 gap-1 text-center text-sm font-semibold">
          {calendarDays.map((day) => {
            const isCurrentMonth = isSameMonth(day, currentMonth);
            const isPast = isBefore(day, today);
            const isSelected = selectedDate && isSameDay(day, selectedDate);
            const isTodayDay = isSameDay(day, today);

            return (
              <button
                key={day.toISOString()}
                type="button"
                disabled={!isCurrentMonth || isPast}
                onClick={() => {
                  onSelectDate(day);
                  onSelectTimeSlot(''); // új nap → az idősáv-választás törlése
                }}
                className={`h-9 w-full rounded-xl flex items-center justify-center transition-all ${
                  isSelected
                    ? 'bg-emerald-600 text-white font-black shadow-md shadow-emerald-600/25'
                    : !isCurrentMonth || isPast
                    ? 'text-slate-300 dark:text-slate-700 cursor-not-allowed'
                    : isTodayDay
                    ? 'text-emerald-700 font-black ring-1 ring-emerald-300 hover:bg-emerald-50'
                    : 'text-slate-700 dark:text-slate-200 hover:bg-emerald-50 dark:hover:bg-slate-800'
                }`}
              >
                {isCurrentMonth ? format(day, 'd') : ''}
              </button>
            );
          })}
        </div>
      </div>

      {/* A kiválasztott nap idősávjai */}
      <div className="space-y-3">
        <div>
          <h3 className="text-sm font-black text-slate-800 dark:text-slate-100">
            {selectedDate ? format(selectedDate, 'MMMM d., EEEE', { locale: hu }) : 'Válassz egy napot!'}
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            {selectedDate ? 'Szabad idősávok (45 perc):' : 'Kattints egy napra a naptárban.'}
          </p>
        </div>

        {selectedDate && (
          loadingSlots ? (
            <div className="py-6 text-xs text-slate-400 flex items-center gap-2">
              <Loader2 className="w-4 h-4 animate-spin text-emerald-600" />
              <span>Időpontok betöltése…</span>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-2">
              {DEFAULT_TIME_SLOTS.map((slot) => {
                // a mai nap már elkezdődött idősávjai sem foglalhatók
                const [h, m] = slot.split(' - ')[0].split(':').map(Number);
                const slotStart = new Date(selectedDate);
                slotStart.setHours(h, m, 0, 0);
                const isBooked = bookedSlots.includes(slot) || slotStart.getTime() <= Date.now();
                const isSelected = selectedTimeSlot === slot;

                return (
                  <button
                    key={slot}
                    type="button"
                    disabled={isBooked}
                    onClick={() => onSelectTimeSlot(slot)}
                    title={isBooked ? 'Nem foglalható' : undefined}
                    className={`px-3 py-2.5 rounded-xl border text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                      isBooked
                        ? 'bg-slate-50 dark:bg-slate-900 text-slate-300 dark:text-slate-600 border-slate-100 dark:border-slate-800 cursor-not-allowed line-through'
                        : isSelected
                        ? 'bg-emerald-600 text-white border-emerald-600 shadow-md shadow-emerald-600/25'
                        : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-emerald-400 hover:bg-emerald-50'
                    }`}
                  >
                    {isSelected ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Clock className="w-3.5 h-3.5 opacity-60" />}
                    <span>{slot.replace(' - ', '–')}</span>
                  </button>
                );
              })}
            </div>
          )
        )}
      </div>
    </div>
  );
};
