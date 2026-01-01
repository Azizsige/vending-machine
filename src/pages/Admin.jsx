import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { api } from "../services/api";

// --- 1. SKEMA VALIDASI (YUP) ---
const schema = yup.object().shape({
  name: yup.string().required("Nama produk wajib diisi"),
  price: yup
    .number()
    .typeError("Harga harus angka")
    .positive("Harga harus positif")
    .required("Harga wajib diisi"),
  stock: yup
    .number()
    .typeError("Stok harus angka")
    .min(0, "Stok minimal 0")
    .integer()
    .required("Stok wajib diisi"),
  image: yup
    .string()
    .url("Harus berupa URL gambar valid")
    .required("URL Gambar wajib diisi"),
});

export default function Admin() {
  const [products, setProducts] = useState([]);
  const [editingId, setEditingId] = useState(null);

  // Setup React Hook Form
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  // Load data awal
  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    const data = await api.getProducts();
    setProducts(data);
  };

  // --- 2. HANDLE SUBMIT (TAMBAH / EDIT) ---
  const onSubmit = async (data) => {
    try {
      if (editingId) {
        // Mode Edit
        await api.updateProduct(editingId, data);
        alert("Produk berhasil diupdate!");
      } else {
        // Mode Tambah
        await api.addProduct(data);
        alert("Produk berhasil ditambah!");
      }

      reset();
      setEditingId(null);
      loadProducts();
    } catch (error) {
      console.error("Gagal submit:", error);
      alert("Terjadi kesalahan.");
    }
  };

  // --- 3. HANDLE DELETE ---
  const handleDelete = async (id) => {
    if (window.confirm("Yakin mau hapus produk ini?")) {
      await api.deleteProduct(id);
      loadProducts();
    }
  };

  // --- 4. HANDLE TOMBOL EDIT DI TABEL ---
  const handleEdit = (product) => {
    setEditingId(product.id);

    setValue("name", product.name);
    setValue("price", product.price);
    setValue("stock", product.stock);
    setValue("image", product.image);

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // --- 5. HANDLE BATAL EDIT ---
  const handleCancel = () => {
    setEditingId(null);
    reset();
  };

  return (
    <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* FORM SECTION (KIRI) */}
      <div className="bg-white p-6 rounded-xl shadow-lg h-fit">
        <h2 className="text-xl font-bold mb-4 text-gray-800 border-b pb-2">
          {editingId ? "✏️ Edit Produk" : "➕ Tambah Produk"}
        </h2>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Input Nama */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Nama Produk
            </label>
            <input
              {...register("name")}
              className="w-full mt-1 p-2 border rounded focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="Contoh: Kopi Susu"
            />
            <p className="text-red-500 text-xs mt-1">{errors.name?.message}</p>
          </div>

          {/* Input Harga */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Harga (Rp)
            </label>
            <input
              type="number"
              {...register("price")}
              className="w-full mt-1 p-2 border rounded focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="5000"
            />
            <p className="text-red-500 text-xs mt-1">{errors.price?.message}</p>
          </div>

          {/* Input Stok */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Stok Awal
            </label>
            <input
              type="number"
              {...register("stock")}
              className="w-full mt-1 p-2 border rounded focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="10"
            />
            <p className="text-red-500 text-xs mt-1">{errors.stock?.message}</p>
          </div>

          {/* Input Image URL */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              URL Gambar
            </label>
            <input
              {...register("image")}
              className="w-full mt-1 p-2 border rounded focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="https://..."
            />
            <p className="text-red-500 text-xs mt-1">{errors.image?.message}</p>
            <p className="text-xs text-gray-400 mt-1">
              *Gunakan https://placehold.co/200 jika tidak ada gambar
            </p>
          </div>

          {/* Tombol Action */}
          <div className="flex gap-2 pt-2">
            <button
              type="submit"
              className={`flex-1 py-2 rounded text-white font-bold transition ${
                editingId
                  ? "bg-yellow-500 hover:bg-yellow-600"
                  : "bg-blue-600 hover:bg-blue-700"
              }`}
            >
              {editingId ? "Update" : "Simpan"}
            </button>

            {editingId && (
              <button
                type="button"
                onClick={handleCancel}
                className="px-4 py-2 bg-gray-300 hover:bg-gray-400 rounded text-gray-700 font-bold"
              >
                Batal
              </button>
            )}
          </div>
        </form>
      </div>

      {/* LIST PRODUCT SECTION (KANAN) */}
      <div className="lg:col-span-2">
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-gray-800 text-white">
              <tr>
                <th className="p-4">Produk</th>
                <th className="p-4">Harga</th>
                <th className="p-4">Stok</th>
                <th className="p-4 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {products.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50">
                  <td className="p-4 flex items-center gap-3">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-10 h-10 rounded object-cover border"
                    />
                    <span className="font-bold text-gray-700">{item.name}</span>
                  </td>
                  <td className="p-4 text-green-600 font-bold">
                    {item.price.toLocaleString("id-ID")}
                  </td>
                  <td className="p-4">
                    <span
                      className={`px-2 py-1 rounded text-xs font-bold ${
                        item.stock > 0
                          ? "bg-green-100 text-green-800"
                          : "bg-red-100 text-red-800"
                      }`}
                    >
                      {item.stock}
                    </span>
                  </td>
                  <td className="p-4 flex justify-center gap-2">
                    <button
                      onClick={() => handleEdit(item)}
                      className="bg-yellow-100 text-yellow-700 p-2 rounded hover:bg-yellow-200"
                    >
                      ✏️
                    </button>
                    <button
                      onClick={() => handleDelete(item.id)}
                      className="bg-red-100 text-red-700 p-2 rounded hover:bg-red-200"
                    >
                      🗑️
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
