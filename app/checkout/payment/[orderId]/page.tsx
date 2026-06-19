"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import CountdownTimer from "@/components/CountdownTimer";
import { ArrowLeft, CheckCircle, Upload } from "lucide-react";
import Link from "next/link";

interface Order {
  id: string;
  total: number;
  status: string;
  createdAt: string;
}

export default function PaymentPage({
  params,
}: {
  params: { orderId: string };
}) {
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const router = useRouter();

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        // Fetch order details (reuse existing API or simplified fetch)
        // For now, consistent with existing pattern, we might need a specific endpoint
        // simplified fetching from existing /api/orders if it returns all user orders
        // or a new single order endpoint.
        // Assuming /api/orders returns array, we filter. Ideally should be /api/orders/[id]
        const res = await fetch("/api/orders");
        if (res.ok) {
          const orders = await res.json();
          const foundOrder = orders.find((o: Order) => o.id === params.orderId);
          if (foundOrder) {
            setOrder(foundOrder);
          } else {
            console.error("Order not found");
            router.push("/profile");
          }
        }
      } catch (error) {
        console.error("Error fetching order:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [params.orderId, router]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleUpload = async () => {
    if (!file || !order) return;

    setUploading(true);
    try {
      // 1. Upload file
      const formData = new FormData();
      formData.append("file", file);

      const uploadRes = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      if (!uploadRes.ok) throw new Error("File upload failed");

      const uploadData = await uploadRes.json();
      const fileUrl = uploadData.url;

      // 2. Update order status
      const updateRes = await fetch("/api/orders/payment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          orderId: order.id,
          paymentProof: fileUrl,
        }),
      });

      if (!updateRes.ok) throw new Error("Payment update failed");

      // Success
      alert("Bukti pembayaran berhasil dikirim!");
      router.push("/profile");
    } catch (error) {
      console.error(error);
      alert("Terjadi kesalahan saat mengupload bukti pembayaran.");
    } finally {
      setUploading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white">
        Loading...
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white">
        Order not found
      </div>
    );
  }

  // Calculate target date (24 hours from creation)
  const targetDate = new Date(
    new Date(order.createdAt).getTime() + 24 * 60 * 60 * 1000,
  );

  return (
    <div className="min-h-screen bg-primary-950 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 bg-primary-900/40 backdrop-blur-sm p-8 rounded-2xl border border-primary-800 shadow-2xl">
        {/* Header */}
        <div className="text-center space-y-2">
          <h2 className="text-primary-200 text-sm font-medium uppercase tracking-wider">
            Total Tagihan
          </h2>
          <div className="text-4xl font-bold text-orange-500 font-serif">
            Rp {order.total.toLocaleString("id-ID")}
          </div>
        </div>

        {/* Timer */}
        <div className="flex flex-col items-center space-y-4 py-6 border-t border-primary-800 border-b">
          <p className="text-primary-200 text-sm">
            Selesaikan pembayaran dalam
          </p>
          <CountdownTimer targetDate={targetDate} />
          <p className="text-xs text-primary-400 text-center">
            Pesanan akan otomatis dibatalkan jika belum dibayar dalam batas
            waktu.
          </p>
        </div>

        {/* Bank Details */}
        <div className="bg-primary-950/50 rounded-xl p-6 space-y-4 border border-primary-800">
          <div className="flex items-center justify-between">
            <span className="text-white font-bold text-lg">BCA</span>
            <span className="text-primary-200 text-xs">Bank Transfer</span>
          </div>
          <div className="flex flex-col space-y-1">
            <span className="text-2xl text-white font-mono tracking-widest">
              123-456-7890
            </span>
            <span className="text-primary-300 text-sm">
              a.n. SCENTIS OFFICIAL
            </span>
          </div>
          <div className="bg-orange-500/10 text-orange-400 text-xs p-3 rounded-lg flex items-start">
            <div className="mr-2 mt-0.5">⚠️</div>
            Silakan transfer sesuai nominal yang tertera hingga digit terakhir.
          </div>
        </div>

        {/* Upload Section */}
        <div className="space-y-4">
          <label className="block text-sm font-medium text-primary-200">
            Upload Bukti Transfer
          </label>

          <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-primary-700 border-dashed rounded-xl hover:border-orange-500 transition-colors cursor-pointer relative group bg-primary-950/30">
            <div className="space-y-1 text-center">
              {file ? (
                <div className="flex flex-col items-center">
                  <CheckCircle className="h-10 w-10 text-green-500 mb-2" />
                  <p className="text-sm text-green-400">{file.name}</p>
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      setFile(null);
                    }}
                    className="text-xs text-red-400 mt-2 hover:text-red-300 z-20 relative"
                  >
                    Hapus
                  </button>
                </div>
              ) : (
                <>
                  <Upload className="mx-auto h-12 w-12 text-primary-400 group-hover:text-orange-500 transition-colors" />
                  <div className="flex text-sm text-primary-400">
                    <label
                      htmlFor="file-upload"
                      className="relative cursor-pointer rounded-md font-medium text-orange-500 hover:text-orange-400 focus-within:outline-none"
                    >
                      <span>Upload a file</span>
                      <input
                        id="file-upload"
                        name="file-upload"
                        type="file"
                        className="sr-only"
                        onChange={handleFileChange}
                        accept="image/*"
                      />
                    </label>
                    <p className="pl-1">or drag and drop</p>
                  </div>
                  <p className="text-xs text-primary-500">
                    PNG, JPG, GIF up to 5MB
                  </p>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="space-y-4 pt-4">
          <button
            onClick={handleUpload}
            disabled={!file || uploading}
            className="w-full flex justify-center py-3 px-4 border border-transparent rounded-full shadow-sm text-sm font-bold text-white bg-orange-600 hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-orange-500/20"
          >
            {uploading ? "Mengirim..." : "Kirim Bukti Pembayaran"}
          </button>

          <Link
            href="/profile"
            className="block text-center text-sm text-primary-400 hover:text-white transition-colors"
          >
            Bayar Nanti (Masuk ke Riwayat Pesanan)
          </Link>
        </div>
      </div>
    </div>
  );
}
