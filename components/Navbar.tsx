"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState, FormEvent, Fragment } from "react";
import { useCartStore } from "@/store/cartStore";
import {
  ShoppingCart,
  User,
  LogOut,
  Menu,
  X,
  Search,
  ChevronDown,
} from "lucide-react";
import { Menu as HeadlessMenu, Transition } from "@headlessui/react";
import clsx from "clsx";

// ... imports
import { useAuthStore } from "@/store/authStore";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const cartItems = useCartStore((state) => state.items);
  const clearCart = useCartStore((state) => state.clearCart);

  const { user, setUser } = useAuthStore();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [hasHydrated, setHasHydrated] = useState(false);

  useEffect(() => {
    setHasHydrated(true);
  }, []);

  // Re-verify session on mount/navigation to ensure cookie is valid
  // If cookie is gone but local storage persists, we should clear it.
  useEffect(() => {
    console.log("Navbar: verifying session...");
    fetch("/api/auth/me", { cache: "no-store" })
      .then((res) => {
        if (res.ok) return res.json();
        throw new Error("Not authenticated");
      })
      .then((data) => {
        console.log("Navbar: session verified", data.user);
        setUser(data.user);
      })
      .catch((err) => {
        console.error("Navbar: session verification failed", err);
        setUser(null);
      });
  }, [pathname, setUser]);

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    setUser(null);
    clearCart();
    router.push("/login");
    router.refresh(); // Refresh server components if any
  };

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/products?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <nav className="bg-primary-900 shadow-md sticky top-0 z-50 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link
              href="/"
              className="text-3xl font-extrabold tracking-tight font-serif"
            >
              Scentis.
            </Link>
          </div>

          {/* Desktop Search */}
          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <form onSubmit={handleSearch} className="w-full relative">
              <input
                type="text"
                placeholder="Search fragrances..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-primary-800 text-white placeholder-primary-300 rounded-full py-2 pl-4 pr-10 focus:outline-none focus:ring-2 focus:ring-primary-400"
              />
              <button
                type="submit"
                className="absolute right-0 top-0 mt-2 mr-3 text-primary-300 hover:text-white"
              >
                <Search className="h-5 w-5" />
              </button>
            </form>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              href="/"
              className="text-primary-100 hover:text-white font-medium"
            >
              Home
            </Link>

            {/* Products Dropdown (Headless UI) */}
            <HeadlessMenu as="div" className="relative inline-block text-left">
              <div>
                <HeadlessMenu.Button className="flex items-center text-primary-100 hover:text-white font-medium focus:outline-none">
                  Products{" "}
                  <ChevronDown className="ml-1 h-4 w-4" aria-hidden="true" />
                </HeadlessMenu.Button>
              </div>
              <Transition
                as={Fragment}
                enter="transition ease-out duration-100"
                enterFrom="transform opacity-0 scale-95"
                enterTo="transform opacity-100 scale-100"
                leave="transition ease-in duration-75"
                leaveFrom="transform opacity-100 scale-100"
                leaveTo="transform opacity-0 scale-95"
              >
                <HeadlessMenu.Items className="absolute left-0 mt-2 w-48 origin-top-left bg-white divide-y divide-gray-100 rounded-md shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
                  <div className="px-1 py-1">
                    <HeadlessMenu.Item>
                      {({ active }) => (
                        <Link
                          href="/products"
                          className={clsx(
                            active
                              ? "bg-primary-50 text-primary-900"
                              : "text-gray-900",
                            "group flex w-full items-center rounded-md px-2 py-2 text-sm",
                          )}
                        >
                          All Products
                        </Link>
                      )}
                    </HeadlessMenu.Item>
                    <HeadlessMenu.Item>
                      {({ active }) => (
                        <Link
                          href="/products?category=MEN"
                          className={clsx(
                            active
                              ? "bg-primary-50 text-primary-900"
                              : "text-gray-900",
                            "group flex w-full items-center rounded-md px-2 py-2 text-sm",
                          )}
                        >
                          Men
                        </Link>
                      )}
                    </HeadlessMenu.Item>
                    <HeadlessMenu.Item>
                      {({ active }) => (
                        <Link
                          href="/products?category=WOMEN"
                          className={clsx(
                            active
                              ? "bg-primary-50 text-primary-900"
                              : "text-gray-900",
                            "group flex w-full items-center rounded-md px-2 py-2 text-sm",
                          )}
                        >
                          Women
                        </Link>
                      )}
                    </HeadlessMenu.Item>
                  </div>
                </HeadlessMenu.Items>
              </Transition>
            </HeadlessMenu>

            <Link
              href="/about"
              className="text-primary-100 hover:text-white font-medium"
            >
              About
            </Link>
            <Link
              href="/contact"
              className="text-primary-100 hover:text-white font-medium"
            >
              Contact
            </Link>

            {/* Icons */}
            <div className="flex items-center space-x-6 pl-4 border-l border-primary-700">
              <Link
                href="/cart"
                className="relative p-1 text-primary-100 hover:text-white"
              >
                <ShoppingCart className="h-6 w-6" />
                {cartItems.length > 0 && (
                  <span className="absolute -top-1 -right-1 inline-flex items-center justify-center h-5 w-5 text-xs font-bold leading-none text-white bg-red-500 rounded-full">
                    {cartItems.reduce((acc, item) => acc + item.quantity, 0)}
                  </span>
                )}
              </Link>

              {hasHydrated && user ? (
                <HeadlessMenu
                  as="div"
                  className="relative inline-block text-left"
                >
                  <div>
                    <HeadlessMenu.Button className="flex items-center text-primary-100 hover:text-white focus:outline-none">
                      <User className="h-6 w-6" />
                    </HeadlessMenu.Button>
                  </div>
                  <Transition
                    as={Fragment}
                    enter="transition ease-out duration-100"
                    enterFrom="transform opacity-0 scale-95"
                    enterTo="transform opacity-100 scale-100"
                    leave="transition ease-in duration-75"
                    leaveFrom="transform opacity-100 scale-100"
                    leaveTo="transform opacity-0 scale-95"
                  >
                    <HeadlessMenu.Items className="absolute right-0 mt-2 w-56 origin-top-right bg-white divide-y divide-gray-100 rounded-md shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
                      <div className="px-4 py-3">
                        <p className="text-sm">Signed in as</p>
                        <p className="text-sm font-medium text-gray-900 truncate">
                          {user.name}
                        </p>
                      </div>
                      <div className="px-1 py-1">
                        <HeadlessMenu.Item>
                          {({ active }) => (
                            <Link
                              href="/profile"
                              className={clsx(
                                active
                                  ? "bg-primary-50 text-primary-900"
                                  : "text-gray-900",
                                "group flex w-full items-center rounded-md px-2 py-2 text-sm",
                              )}
                            >
                              Profile
                            </Link>
                          )}
                        </HeadlessMenu.Item>
                        {user.role === "ADMIN" && (
                          <HeadlessMenu.Item>
                            {({ active }) => (
                              <Link
                                href="/admin"
                                className={clsx(
                                  active
                                    ? "bg-primary-50 text-primary-900"
                                    : "text-gray-900",
                                  "group flex w-full items-center rounded-md px-2 py-2 text-sm",
                                )}
                              >
                                Dashboard
                              </Link>
                            )}
                          </HeadlessMenu.Item>
                        )}
                      </div>
                      <div className="px-1 py-1">
                        <HeadlessMenu.Item>
                          {({ active }) => (
                            <button
                              onClick={handleLogout}
                              className={clsx(
                                active
                                  ? "bg-red-50 text-red-900"
                                  : "text-gray-900",
                                "group flex w-full items-center rounded-md px-2 py-2 text-sm text-red-600",
                              )}
                            >
                              Sign out
                            </button>
                          )}
                        </HeadlessMenu.Item>
                      </div>
                    </HeadlessMenu.Items>
                  </Transition>
                </HeadlessMenu>
              ) : (
                <div className="space-x-3 text-sm font-medium">
                  <Link
                    href="/login"
                    className="text-primary-100 hover:text-white"
                  >
                    Login
                  </Link>
                  <span className="text-primary-600">|</span>
                  <Link
                    href="/register"
                    className="text-white bg-primary-600 hover:bg-primary-500 px-4 py-2 rounded-full transition"
                  >
                    Register
                  </Link>
                </div>
              )}
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <Link
              href="/cart"
              className="relative p-2 text-primary-100 hover:text-white mr-4"
            >
              <ShoppingCart className="h-6 w-6" />
              {cartItems.length > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-1.5 py-0.5 text-xs font-bold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-red-600 rounded-full">
                  {cartItems.reduce((acc, item) => acc + item.quantity, 0)}
                </span>
              )}
            </Link>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-primary-100 hover:text-white hover:bg-primary-800 focus:outline-none"
            >
              {isMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-primary-800">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <form onSubmit={handleSearch} className="px-3 py-2">
              <input
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-primary-900 text-white placeholder-primary-400 rounded-md py-2 px-4 focus:outline-none"
              />
            </form>
            <Link
              href="/"
              className="block px-3 py-2 rounded-md text-base font-medium text-white hover:bg-primary-700"
            >
              Home
            </Link>
            <Link
              href="/products"
              className="block px-3 py-2 rounded-md text-base font-medium text-white hover:bg-primary-700"
            >
              All Products
            </Link>
            <Link
              href="/products?category=MEN"
              className="block px-3 py-2 rounded-md text-base font-medium text-white hover:bg-primary-700 pl-6"
            >
              Men
            </Link>
            <Link
              href="/products?category=WOMEN"
              className="block px-3 py-2 rounded-md text-base font-medium text-white hover:bg-primary-700 pl-6"
            >
              Women
            </Link>
            <Link
              href="/about"
              className="block px-3 py-2 rounded-md text-base font-medium text-white hover:bg-primary-700"
            >
              About
            </Link>
            <Link
              href="/contact"
              className="block px-3 py-2 rounded-md text-base font-medium text-white hover:bg-primary-700"
            >
              Contact
            </Link>

            <div className="border-t border-primary-700 pt-4 pb-3">
              {hasHydrated && user ? (
                <>
                  <div className="flex items-center px-5 mb-3">
                    <div className="flex-shrink-0">
                      <User className="h-10 w-10 text-primary-300 rounded-full bg-primary-600 p-2" />
                    </div>
                    <div className="ml-3">
                      <div className="text-base font-medium leading-none text-white">
                        {user.name}
                      </div>
                      <div className="text-sm font-medium leading-none text-primary-300 mt-1">
                        {user.role}
                      </div>
                    </div>
                  </div>
                  <Link
                    href="/profile"
                    className="block px-3 py-2 rounded-md text-base font-medium text-white hover:bg-primary-700"
                  >
                    Your Profile
                  </Link>
                  {user.role === "ADMIN" && (
                    <Link
                      href="/admin"
                      className="block px-3 py-2 rounded-md text-base font-medium text-white hover:bg-primary-700"
                    >
                      Dashboard
                    </Link>
                  )}
                  <button
                    onClick={handleLogout}
                    className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-red-300 hover:bg-primary-700 hover:text-white"
                  >
                    Sign out
                  </button>
                </>
              ) : (
                <div className="px-3 space-y-2">
                  <Link
                    href="/login"
                    className="block text-center w-full py-2 border border-transparent rounded-md shadow-sm text-base font-medium text-white bg-primary-600 hover:bg-primary-700"
                  >
                    Login
                  </Link>
                  <Link
                    href="/register"
                    className="block text-center w-full py-2 border border-blue-300 rounded-md shadow-sm text-base font-medium text-blue-100 hover:bg-blue-800"
                  >
                    Register
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
