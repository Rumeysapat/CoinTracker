import React from 'react';
import CoinHeader from '../../components/detail/coin-header';
import CoinPrice from '../../components/detail/coin-price';
import CoinChart from '../../components/detail/coin-chart';
import CoinStats from '../../components/detail/coin-stats';
import CoinDescription from '../../components/detail/coin-description';
import { useParams } from 'react-router-dom';
import { useEffect } from 'react';
import coinApi from '../../../utils/api';
import { useState } from 'react';
import Loader from '../../components/loader';
import Error from '../../components/error';

const Detail = () => {
  // coin detay state'leri
  const { id } = useParams();
  const [coin, setCoin] = useState('null');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [selectedPeriod, setSelectedPeriod] = useState(7);
  // fiyat geçmişi state'Leri
  const [historyLoading, setHistoryLoading] = useState(true);
  const [priceHistory, setPriceHistory] = useState([]);

  const fetchCoinDetails = (refreshing = false) => {
    if (refreshing) setRefreshing(true);
    else setLoading(true);
    coinApi
      .getCoinDetails(id)
      .then((data) => {
        setCoin(data);
      })
      .catch((err) => setError(err.message))
      .finally(() => {
        setLoading(false);
        setRefreshing(false);
      });
  };

  // coin'in fiyat geçmişini api'dan al
  const fetchPriceHistory = () => {
    setHistoryLoading(true);

    coinApi
      .getPriceHistory(id, selectedPeriod)
      .then((data) => {
        setPriceHistory(data);
        console.log(data);
        setError(null);
      })
      .catch((err) => setError(err.message))
      .finally(() => setHistoryLoading(false));
  };

  // sayfa yüklenme anında çalışır
  useEffect(() => {
    fetchCoinDetails();
    fetchPriceHistory();
  }, []);

  // seçili zaman periyodu değiştiğinde güncel verileri al
  useEffect(() => {
    if (coin) {
      refreshData();
    }
  }, [selectedPeriod]);

  // yenileme anında çalışıcak fonksiyon
  const refreshData = () => {
    fetchCoinDetails(true);
    fetchPriceHistory();
  };

  if (loading) return <Loader />;

  if (error) return <Error message={error} refetch={fetchCoinDetails} />;
  return (
    <div className="space-y-6">
      <CoinHeader coin={coin} refreshing={refreshing} onRefresh={refreshData} />
      <CoinPrice coin={coin} />
      <CoinChart
        selectedPeriod={selectedPeriod}
        setSelectedPeriod={setSelectedPeriod}
        priceHistory={priceHistory}
        historyLoading={historyLoading}
        symbol={coin.symbol}
      />
      <CoinStats coin={coin} />
      <CoinDescription coin={coin} />
    </div>
  );
};

export default Detail;
