import { useEffect, useState } from "react";
import { api } from "../services/api";

export default function Home() {
  // --- STATE (Data yang bisa berubah) ---
  const [products, setProducts] = useState([]);
  const [money, setMoney] = useState(0);
  const [message, setMessage] = useState("Silakan masukkan uang.");
  const [loading, setLoading] = useState(true);

  // --- 1. Load Produk saat pertama buka ---
  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const data = await api.getProducts();
      setProducts(data);
    } catch (error) {
      console.error("Gagal ambil data", error);
      setMessage("Error mengambil data produk.");
    } finally {
      setLoading(false);
    }
  };

  // --- 2. Format Rupiah biar cantik ---
  const formatRupiah = (number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
    }).format(number);
  };

  // --- 3. Fungsi Masukkan Uang ---
  const handleInsertMoney = (amount) => {
    setMoney((prev) => prev + amount);
    setMessage(`Uang masuk: ${formatRupiah(amount)}`);
  };

  // --- 4. Fungsi Kembalikan Uang ---
  const handleRefund = () => {
    if (money === 0) {
      setMessage("Tidak ada uang yang perlu dikembalikan.");
      return;
    }
    setMessage(`Kembalian Anda: ${formatRupiah(money)}. Terima kasih!`);
    setMoney(0);
  };

  // --- 5. LOGIKA UTAMA: BELI PRODUK ---
  const handleBuy = async (product) => {
    // Validasi 1: Cek Stok
    if (product.stock <= 0) {
      setMessage(`Maaf, ${product.name} stoknya habis!`);
      return;
    }

    // Validasi 2: Cek Uang
    if (money < product.price) {
      setMessage(
        `Uang tidak cukup. Kurang ${formatRupiah(product.price - money)}`
      );
      return;
    }

    try {
      // Hitung sisa stok dan kembalian
      const newStock = product.stock - 1;
      const change = money - product.price;

      // A. Update Stok di Database (PATCH)
      await api.updateStock(product.id, newStock);

      // B. Simpan History Transaksi (POST)
      await api.saveTransaction({
        productName: product.name,
        price: product.price,
        date: new Date().toISOString(),
      });

      // C. Update UI
      setMoney(change);
      setMessage(
        `Berhasil beli ${product.name}! Kembalian: ${formatRupiah(change)}`
      );

      // D. Refresh data produk biar stok di layar update
      fetchProducts();
    } catch (error) {
      console.error("Transaksi gagal", error);
      setMessage("Terjadi kesalahan saat transaksi.");
    }
  };

  if (loading) return <div className="text-center p-10">Loading Mesin...</div>;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {/* BAGIAN KIRI: Rak Makanan (Grid Produk) */}
      <div className="md:col-span-2">
        <h2 className="text-2xl font-bold mb-4 border-b-2 border-blue-500 inline-block">
          Pilih Produk
        </h2>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
          {products.map((product) => (
            <div
              key={product.id}
              className={`bg-white p-4 rounded-xl shadow-md flex flex-col items-center transition-all ${
                product.stock === 0 ? "opacity-50 grayscale" : "hover:scale-105"
              }`}
            >
              <div className="relative w-full h-32 mb-3">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-contain rounded-md"
                />
                <span className="absolute top-0 right-0 bg-gray-800 text-white text-xs px-2 py-1 rounded-bl-lg">
                  Stok: {product.stock}
                </span>
              </div>

              <h3 className="font-bold text-lg text-center leading-tight mb-1">
                {product.name}
              </h3>
              <p className="text-blue-600 font-bold mb-3">
                {formatRupiah(product.price)}
              </p>

              <button
                onClick={() => handleBuy(product)}
                disabled={product.stock === 0}
                className={`w-full py-2 rounded-lg font-bold text-white transition ${
                  product.stock === 0
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-green-500 hover:bg-green-600 active:bg-green-700"
                }`}
              >
                {product.stock === 0 ? "Habis" : "Beli"}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* BAGIAN KANAN: Panel Kontrol (Uang & Pesan) */}
      <div className="md:col-span-1">
        <div className="bg-gray-800 text-white p-6 rounded-2xl shadow-xl sticky top-24">
          {/* Layar LCD */}
          <div className="bg-black text-green-400 font-mono p-4 rounded-lg mb-6 border-4 border-gray-600 shadow-inner">
            <p className="text-sm opacity-80">Saldo Anda:</p>
            <p className="text-3xl font-bold text-right mb-2">
              {formatRupiah(money)}
            </p>
            <div className="h-px bg-green-900 my-2"></div>
            <p className="text-sm text-yellow-300 animate-pulse"> {message}</p>
          </div>

          {/* Slot Uang */}
          <h3 className="font-bold mb-3 text-gray-400">Masukkan Uang:</h3>
          <div className="grid grid-cols-3 gap-2 mb-6">
            {[2000, 5000, 10000, 20000, 50000].map((nominal) => (
              <button
                key={nominal}
                onClick={() => handleInsertMoney(nominal)}
                className="bg-blue-600 hover:bg-blue-500 py-2 rounded shadow text-sm font-bold active:translate-y-1 transition"
              >
                {nominal / 1000}k
              </button>
            ))}
          </div>

          {/* Tombol Aksi */}
          <button
            onClick={handleRefund}
            className="w-full bg-red-600 hover:bg-red-500 text-white font-bold py-3 rounded-lg shadow-lg active:scale-95 transition flex items-center justify-center gap-2"
          >
            🔄 Ambil Kembalian
          </button>
        </div>
      </div>
    </div>
  );
}
