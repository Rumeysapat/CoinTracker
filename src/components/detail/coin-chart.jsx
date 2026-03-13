import React from 'react';
import { Calendar } from 'lucide-react';
import ChartLoader from '../loader/chart-loader';
import PriceChart from '../../components/detail/price-chart';

const CoinChart = ({
  selectedPeriod,
  setSelectedPeriod,
  symbol,
  historyLoading,
  priceHistory,
}) => {
  const periodOptions = [
    { day: 1, label: '1G' },
    { day: 7, label: '7G' },
    { day: 30, label: '1A' },
    { day: 90, label: '3A' },
    { day: 365, label: '1Y' },
  ];
  return (
    <div className="detail-container">
      <div>
        <div className="flex items-center gap-4">
          <Calendar className="size-5 text-gray-600 dark:text-gray-400" />
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
            Fiyat Geçmişi
          </h2>

          <div className="flex gap-2">
            {periodOptions.map(({ day, label }) => (
              <button
                key={day}
                onClick={() => setSelectedPeriod(day)}
                className={`px-3 py-1 text-sm rounded-md transition
              ${
                selectedPeriod == day
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 text-gray-700 dark:bg-gray-700 dark:text-gray-300 hover:bg-gray-400 dark:hover:bg-gray-600'
              }
           `}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {historyLoading ? (
        <ChartLoader />
      ) : (
        <PriceChart
          symbol={symbol}
          priceHistory={priceHistory}
          days={selectedPeriod}
        />
      )}
    </div>
  );
};

export default CoinChart;
