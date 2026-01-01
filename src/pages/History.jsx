import { useEffect, useState } from "react";
import { api } from "../services/api";

export default function History() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const data = await api.getTransactions();
      setTransactions(data);
    } catch (error) {
      console.error("Gagal ambil history", error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const formatRupiah = (number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
    }).format(number);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold mb-6 text-gray-800 border-b-4 border-blue-500 inline-block pb-1">
        📜 Riwayat Transaksi
      </h2>

      {loading ? (
        <p>Loading data...</p>
      ) : transactions.length === 0 ? (
        <div className="text-center p-10 bg-white rounded-lg shadow">
          <p className="text-gray-500">Belum ada transaksi.</p>
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200">
          <table className="w-full text-left border-collapse">
            <thead className="bg-gray-800 text-white">
              <tr>
                <th className="p-4">Waktu</th>
                <th className="p-4">Produk</th>
                <th className="p-4 text-right">Harga</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((trx) => (
                <tr
                  key={trx.id}
                  className="border-b hover:bg-gray-50 transition"
                >
                  <td className="p-4 text-gray-600 font-mono text-sm">
                    {formatDate(trx.date)}
                  </td>
                  <td className="p-4 font-bold text-gray-800">
                    {trx.productName}
                  </td>
                  <td className="p-4 text-right text-green-600 font-bold">
                    {formatRupiah(trx.price)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
