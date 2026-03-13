import { ArrowLeft } from 'lucide-react';
import React from 'react';
import { Link } from 'react-router-dom';
import { Star } from 'lucide-react';
import { RefreshCw } from 'lucide-react';

const CoinHeader = ({ coin, refreshing, onRefresh }) => {
  console.log(refreshing);
  return (
    <div className=" flex items-center justify-between">
      <div className=" flex items-center gap-4">
        <Link
          to="/"
          className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700  rounded-lg transition"
        >
          <ArrowLeft className="size-5 " />
        </Link>
        <div className="flex items-center gap-4">
          <img
            src={coin.image.small}
            alt={coin.name}
            className="size-12 rounded-full"
          />
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
              {coin.name} ({coin.symbol})
            </h1>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {coin.market_cap_rank}
            </p>
          </div>
        </div>
      </div>

      <div>
        <button
          onClick={onRefresh}
          disabled={refreshing}
          className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
        >
          <RefreshCw
            className={`size-5 text-gray-500 dark:text-gray-400 ${refreshing ? 'animate-spin' : ''}`}
          />
        </button>
        <button className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700">
          <Star className="size-5 text-gray-500 dark:text-gray-400" />
        </button>
      </div>
    </div>
  );
};

export default CoinHeader;
