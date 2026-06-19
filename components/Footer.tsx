"use client";

import { useState } from "react";
import Link from "next/link";

export default function Footer() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("Sending...");

    try {
      const res = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, message }),
      });

      if (res.ok) {
        setStatus("Feedback sent! Thank you.");
        setName("");
        setPhone("");
        setMessage("");
      } else {
        setStatus("Failed to send feedback.");
      }
    } catch (error) {
      setStatus("Error sending feedback.");
    }
  };

  return (
    <footer className="bg-primary-900 text-white pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand & Map */}
          <div>
            <h3 className="text-2xl font-bold mb-4">Scentis</h3>
            <p className="text-primary-200 mb-4">
              Premium fragrances for your unique signature.
            </p>
            <div className="rounded-lg overflow-hidden h-48 w-full">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126906.97520372224!2d106.89097576188617!3d-6.28436241522313!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e698c6900964f69%3A0xd00495351896398!2sBekasi%2C%20Kota%20Bks%2C%20Jawa%20Barat!5e0!3m2!1sid!2sid!4v1771216162039!5m2!1sid!2sid"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-primary-200 hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/products?category=MEN"
                  className="text-primary-200 hover:text-white"
                >
                  Men's Collection
                </Link>
              </li>
              <li>
                <Link
                  href="/products?category=WOMEN"
                  className="text-primary-200 hover:text-white"
                >
                  Women's Collection
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-primary-200 hover:text-white"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-primary-200 hover:text-white"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Feedback Form */}
          <div>
            <h4 className="text-lg font-semibold mb-4">
              We'd love your feedback
            </h4>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                placeholder="Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full px-3 py-2 rounded bg-primary-800 text-white placeholder-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
              <input
                type="tel"
                placeholder="Phone Number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-3 py-2 rounded bg-primary-800 text-white placeholder-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
              <textarea
                placeholder="Message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
                rows={3}
                className="w-full px-3 py-2 rounded bg-primary-800 text-white placeholder-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-500"
              ></textarea>
              <button
                type="submit"
                className="w-full bg-white text-primary-900 py-2 px-4 rounded font-semibold hover:bg-primary-100 transition duration-300"
              >
                Submit Feedback
              </button>
              {status && (
                <p className="text-sm mt-2 text-primary-200">{status}</p>
              )}
            </form>
          </div>
        </div>
        <div className="border-t border-primary-800 mt-12 pt-8 text-center text-primary-400 text-sm">
          &copy; {new Date().getFullYear()} Scentis. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
