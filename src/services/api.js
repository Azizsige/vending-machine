import axios from "axios";

const API_URL = "http://localhost:3000";

export const api = {
  // 1. Ambil semua produk
  getProducts: async () => {
    const response = await axios.get(`${API_URL}/products`);
    return response.data;
  },

  // 2. Update Stok
  updateStock: async (id, newStock) => {
    const strId = String(id);
    const response = await axios.patch(`${API_URL}/products/${strId}`, {
      stock: newStock,
    });
    return response.data;
  },

  // 3. Simpan Transaksi
  saveTransaction: async (transactionData) => {
    const response = await axios.post(
      `${API_URL}/transactions`,
      transactionData
    );
    return response.data;
  },

  // 4. Ambil History
  getTransactions: async () => {
    const response = await axios.get(
      `${API_URL}/transactions?_sort=date&_order=desc`
    );
    return response.data;
  },

  // 5. Tambah Produk Baru
  addProduct: async (data) => {
    const response = await axios.post(`${API_URL}/products`, data);
    return response.data;
  },

  // 6. Update Data Produk
  updateProduct: async (id, data) => {
    const strId = String(id);
    const response = await axios.put(`${API_URL}/products/${strId}`, data);
    return response.data;
  },

  // 7. Hapus Produk
  deleteProduct: async (id) => {
    const strId = String(id);
    const response = await axios.delete(`${API_URL}/products/${strId}`);
    return response.data;
  },
};
