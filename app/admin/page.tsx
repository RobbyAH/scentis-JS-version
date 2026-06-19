"use client";

import Link from "next/link";
import { Package, ShoppingCart, Plus, Users, BarChart } from "lucide-react";

export default function AdminDashboard() {
  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Link
          href="/admin/products"
          className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition card-hover border border-gray-100 flex flex-col items-center text-center"
        >
          <Package className="h-12 w-12 text-purple-600 mb-4" />
          <h3 className="text-lg font-semibold text-gray-900">
            Manage Products
          </h3>
          <p className="text-gray-500 mt-2 text-sm">
            Add, edit, or remove fragrances from the catalog.
          </p>
        </Link>
        <Link
          href="/admin/products/create"
          className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition card-hover border border-gray-100 flex flex-col items-center text-center"
        >
          <Plus className="h-12 w-12 text-green-600 mb-4" />
          <h3 className="text-lg font-semibold text-gray-900">
            Add New Product
          </h3>
          <p className="text-gray-500 mt-2 text-sm">
            Quickly add a new item to the store.
          </p>
        </Link>
        <Link
          href="/admin/orders"
          className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition card-hover border border-gray-100 flex flex-col items-center text-center"
        >
          <ShoppingCart className="h-12 w-12 text-blue-600 mb-4" />
          <h3 className="text-lg font-semibold text-gray-900">Manage Orders</h3>
          <p className="text-gray-500 mt-2 text-sm">
            View and update order statuses.
          </p>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
            <BarChart className="mr-2 h-5 w-5 text-gray-500" /> Recent Activity
          </h3>
          <div className="text-gray-500 text-sm italic">
            No recent activity to display.
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
            <Users className="mr-2 h-5 w-5 text-gray-500" /> User Statistics
          </h3>
          <div className="text-gray-500 text-sm italic">
            User statistics not available.
          </div>
        </div>
      </div>
    </div>
  );
}
