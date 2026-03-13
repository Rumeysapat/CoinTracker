import React, { useCallback, useEffect } from 'react';
import coinApi from '../../../utils/api';
import { useState } from 'react';
import Loader from '../../components/loader';
import CoinCard from '../../components/home/coin-card';
import Error from '../../components/error';
import Searchbar from '../../components/home/searchbar';
import RefreshButton from '../../components/home/refresh-button';
import RefreshInfo from '../../components/home/refresh-info';
import { useMemo } from 'react';
import InfoList from '../../components/home/info-list';

const Home = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [coins, setCoins] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const [search, setSearch] = useState('');
  const [LastUpdatedDate, setLastUpdatedDate] = useState(new Date());

  const fetchCoins = useCallback((refreshing) => {
    if (refreshing) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }

    coinApi
      .getTopCoins()
      .then((data) => {
        setCoins(data);
        setLastUpdatedDate(new Date());
        setError(null);
      })

      .catch((err) => setError(err.message))
      .finally(() => {
        setLoading(false);
        setRefreshing(false);
      });
  }, []);
  //Component ekrana gelince verileri çek.
  useEffect(() => {
    fetchCoins();
  }, []);

  // otomatik yenilenme - her 30sn de bir

  useEffect(() => {
    const id = setInterval(() => {
      fetchCoins(true);
    }, 30000);
    // Component ekrandan ayrılınca intervalı temizle
    return () => clearInterval(id);
  }, []);

  const term = search.toLowerCase();

  const filteredSearch = useMemo(() => {
    return coins.filter((coin) => coin.name.toLowerCase().includes(term));
  }, [coins, term]);

  if (error) return <Error message={error} refetch={fetchCoins} />;

  return (
    <div>
      {/* Başlık */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Kripto Para Piyasası
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            En popüler kripto para birimleri
          </p>
        </div>

        <div className="flex items-center gap-5">
          <Searchbar onSearch={setSearch} />

          <RefreshButton fetchCoins={fetchCoins} disabled={refreshing} />
        </div>
      </div>

      {/* Bilgiler */}
      <InfoList
        total={coins.length}
        lastUpdated={LastUpdatedDate?.toLocaleTimeString()}
      />

      {loading ? (
        <Loader />
      ) : coins.length === 0 ? (
        <p>Coin bulunamadı</p>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredSearch.map((coin) => (
            <CoinCard coin={coin} key={coin.id} />
          ))}
        </div>
      )}

      {/* Yeniliyo Uyarısı */}
      {refreshing && (
        <h1 className="text-center text-sm text-gray-500 mt-4">
          Güncelleniyor...
        </h1>
      )}
      {/* Yeniliyo Uyarısı */}
      <RefreshInfo show={refreshing} />
    </div>
  );
};

export default Home;
