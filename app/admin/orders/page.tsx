import prisma from "@/lib/prisma";
import { updateOrderStatus } from "../actions";
import { redirect } from "next/navigation";
import { jwtVerify } from "jose";
import { cookies } from "next/headers";
import Image from "next/image";
import AdminOrderActions from "@/components/AdminOrderActions";

async function getOrders() {
  const cookieStore = cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) return null;

  try {
    const secret = new TextEncoder().encode(
      process.env.JWT_SECRET || "your-super-secret-jwt-key",
    );
    const { payload } = await jwtVerify(token, secret);
    if (payload.role !== "ADMIN") return null;

    return {
      success: true,
      orders: await prisma.order.findMany({
        include: {
          user: true,
          items: { include: { product: true } },
        },
        orderBy: { createdAt: "desc" },
      }),
    };
  } catch (error: any) {
    console.error("Order fetch error:", error);
    return { success: false, error: error.message || "Failed to fetch orders" };
  }
}

export default async function AdminOrdersPage() {
  const result = await getOrders();

  if (!result) {
    redirect("/login");
  }

  if (!result.success) {
    return (
      <div className="p-8 text-center text-red-600">
        Error loading orders: {result.error}
      </div>
    );
  }

  const orders = result.orders;

  return (
    <div className="p-8 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto space-y-6">
        <h1 className="text-3xl font-bold text-gray-900">Order Management</h1>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-4 font-semibold text-gray-900">ID</th>
                  <th className="px-6 py-4 font-semibold text-gray-900">
                    Member
                  </th>
                  <th className="px-6 py-4 font-semibold text-gray-900">
                    Items
                  </th>
                  <th className="px-6 py-4 font-semibold text-gray-900">
                    Total
                  </th>
                  <th className="px-6 py-4 font-semibold text-gray-900">
                    Proof
                  </th>
                  <th className="px-6 py-4 font-semibold text-gray-900">
                    Status
                  </th>
                  <th className="px-6 py-4 font-semibold text-gray-900">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {orders.map((order) => (
                  <tr
                    key={order.id}
                    className="hover:bg-gray-50 transition-colors"
                  >
                    <td className="px-6 py-4 font-mono text-xs text-gray-500">
                      {order.id.slice(0, 8)}...
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-medium text-gray-900">
                        {order.user.name}
                      </div>
                      <div className="text-gray-500 text-xs">
                        {order.user.email}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-gray-500">
                      {order.items.length} items
                    </td>
                    <td className="px-6 py-4 font-medium text-gray-900">
                      Rp {order.total.toLocaleString("id-ID")}
                    </td>
                    <td className="px-6 py-4">
                      {order.paymentProof ? (
                        <a
                          href={order.paymentProof}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-600 hover:underline text-xs"
                        >
                          View Proof
                        </a>
                      ) : (
                        <span className="text-gray-400 text-xs">-</span>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          order.status === "MENUNGGU_PEMBAYARAN"
                            ? "bg-yellow-100 text-yellow-800"
                            : order.status === "MENUNGGU_KONFIRMASI"
                              ? "bg-blue-100 text-blue-800"
                              : order.status === "DIKEMAS"
                                ? "bg-orange-100 text-orange-800"
                                : order.status === "DIKIRIM"
                                  ? "bg-purple-100 text-purple-800"
                                  : order.status === "SELESAI"
                                    ? "bg-green-100 text-green-800"
                                    : "bg-red-100 text-red-800"
                        }`}
                      >
                        {order.status.replace("_", " ")}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex space-x-2">
                        <AdminOrderActions order={order} />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
