import axios from 'axios';

const api = axios.create({
  baseURL: 'https://api.coingecko.com/api/v3',
  headers: { 'x-cg-demo-api-key': import.meta.env.VITE_API_KEY },
});

//APİ İSTEĞİ ATAN FONKSİYON

const coinApi = {
  async getTopCoins() {
    const res = await api.get('/coins/markets?vs_currency=usd');
    return res.data;
  },

  async getCoinDetails(id) {
    const res = await api.get(`/coins/${id}`);
    return res.data;
  },
  async getPriceHistory(id, days) {
    const res = await api.get(`/coins/${id}/market_chart`, {
      params: { vs_currency: 'usd', days },
    });

    return res.data.prices.map(([timestamp, price]) => ({
      price,
      timestamp,
      date: new Date(timestamp).toISOString(),
    }));
  },
};
export default coinApi;
