"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";

interface Order {
  id: string;
  status: string;
}

export default function AdminOrderActions({ order }: { order: Order }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [resi, setResi] = useState("");

  const updateStatus = async (newStatus: string, receiptNumber?: string) => {
    setLoading(true);
    try {
      const res = await fetch(`/api/admin/orders/${order.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus, receiptNumber }),
      });

      if (res.ok) {
        router.refresh();
      } else {
        alert("Failed to update status");
      }
    } catch (error) {
      console.error(error);
      alert("Error updating status");
    } finally {
      setLoading(false);
    }
  };

  if (loading)
    return <Loader2 className="h-5 w-5 animate-spin text-gray-500" />;

  return (
    <div className="flex flex-col gap-2">
      {order.status === "MENUNGGU_PEMBAYARAN" && (
        <div className="flex gap-2">
          <button
            onClick={() => updateStatus("DIKONFIRMASI")}
            className="px-3 py-1 bg-green-600 text-white text-xs rounded hover:bg-green-700 transition-colors"
          >
            Verifikasi Manual
          </button>
          <button
            onClick={() => updateStatus("DIBATALKAN")}
            className="px-3 py-1 bg-red-600 text-white text-xs rounded hover:bg-red-700 transition-colors"
          >
            Batalkan
          </button>
        </div>
      )}
      {order.status === "MENUNGGU_KONFIRMASI" && (
        <div className="flex gap-2">
          <button
            onClick={() => updateStatus("DIKONFIRMASI")}
            className="px-3 py-1 bg-blue-600 text-white text-xs rounded hover:bg-blue-700 transition-colors"
          >
            Terima
          </button>
          <button
            onClick={() => updateStatus("DIBATALKAN")}
            className="px-3 py-1 bg-red-600 text-white text-xs rounded hover:bg-red-700 transition-colors"
          >
            Tolak
          </button>
        </div>
      )}

      {order.status === "DIKONFIRMASI" && (
        <button
          onClick={() => updateStatus("DIKEMAS")}
          className="px-3 py-1 bg-blue-600 text-white text-xs rounded hover:bg-blue-700 transition-colors"
        >
          Proses / Kemas
        </button>
      )}

      {order.status === "DIKEMAS" && (
        <div className="flex gap-2 items-center">
          <input
            type="text"
            placeholder="No. Resi (Opsional)"
            className="border rounded px-2 py-1 text-xs w-32"
            value={resi}
            onChange={(e) => setResi(e.target.value)}
          />
          <button
            onClick={() => updateStatus("DIKIRIM", resi)}
            className="px-3 py-1 bg-green-600 text-white text-xs rounded hover:bg-green-700 transition-colors"
          >
            Kirim
          </button>
        </div>
      )}

      {order.status === "DIKIRIM" && (
        <button
          onClick={() => updateStatus("SAMPAI")}
          className="px-3 py-1 bg-green-600 text-white text-xs rounded hover:bg-green-700 transition-colors"
        >
          Selesai / Sampai
        </button>
      )}

      {order.status === "SAMPAI" && (
        <button
          onClick={() => updateStatus("SELESAI")}
          className="px-3 py-1 bg-gray-600 text-white text-xs rounded hover:bg-gray-700 transition-colors"
        >
          Arsipkan (Selesai)
        </button>
      )}
    </div>
  );
}
