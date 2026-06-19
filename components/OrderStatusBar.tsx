"use client";

import { Check, CreditCard, Package, Truck, Home, Clock } from "lucide-react";

interface OrderStatusBarProps {
  status: string;
}

export default function OrderStatusBar({ status }: OrderStatusBarProps) {
  const steps = [
    {
      label: "Menunggu Pembayaran",
      status: "MENUNGGU_PEMBAYARAN",
      icon: CreditCard,
    },
    { label: "Dikonfirmasi", status: "DIKONFIRMASI", icon: Check },
    { label: "Dikemas", status: "DIKEMAS", icon: Package },
    { label: "Dikirim", status: "DIKIRIM", icon: Truck },
    { label: "Sampai", status: "SAMPAI", icon: Home },
  ];

  // Logic to determine active step index
  // MENUNGGU_KONFIRMASI is treated as step 0 completed, waiting for step 1
  let activeIndex = -1;
  const statusMap: Record<string, number> = {
    MENUNGGU_PEMBAYARAN: 0,
    MENUNGGU_KONFIRMASI: 0, // Visualized as step 0 done, or pulsing between 0 and 1?
    DIKONFIRMASI: 1,
    DIKEMAS: 2,
    DIKIRIM: 3,
    SAMPAI: 4,
    SELESAI: 4,
  };

  activeIndex = statusMap[status] ?? -1;

  if (status === "DIBATALKAN") {
    return (
      <div className="w-full p-4 bg-red-50 rounded-lg text-red-600 font-bold text-center">
        Pesanan Dibatalkan
      </div>
    );
  }

  return (
    <div className="w-full py-6">
      <div className="flex items-center justify-between relative">
        {/* Progress Bar Background */}
        <div className="absolute left-0 top-1/2 transform -translate-y-1/2 w-full h-1 bg-gray-200 -z-10" />

        {/* Progress Bar Fill */}
        <div
          className="absolute left-0 top-1/2 transform -translate-y-1/2 h-1 bg-blue-600 -z-10 transition-all duration-500"
          style={{ width: `${(activeIndex / (steps.length - 1)) * 100}%` }}
        />

        {steps.map((step, index) => {
          const Icon = step.icon;
          const isActive = index === activeIndex;
          const isCompleted = index <= activeIndex;
          const isFuture = index > activeIndex;

          return (
            <div
              key={index}
              className="flex flex-col items-center group relative"
            >
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-300 z-10 bg-white
                  ${isActive ? "border-orange-500 text-orange-500 scale-110 shadow-lg" : ""}
                  ${isCompleted && !isActive ? "border-blue-600 bg-blue-600 text-white" : ""}
                  ${isFuture ? "border-gray-300 text-gray-300" : ""}
                `}
              >
                {/* Special case: MENUNGGU_KONFIRMASI show Clock on step 0/1 transition? 
                   For simple stepper, just show usual icon */}
                <Icon
                  size={18}
                  className={
                    isActive && status === "DIKIRIM" ? "animate-pulse" : ""
                  }
                />
              </div>

              <span
                className={`absolute top-12 text-[10px] sm:text-xs font-medium text-center w-24
                ${isActive ? "text-orange-600 font-bold" : "text-gray-500"}
              `}
              >
                {step.label}
              </span>
            </div>
          );
        })}
      </div>

      {/* Big Status Text Top Right (Moved via CSS in parent or absolute here?) 
          Requirement says "pojok kanan atas kartu pesanan". This component is likely INSIDE the card. 
          I will let the parent handle the absolute position or render it here if this represents the whole card header.
          For now, this provides just the stepper.
      */}
    </div>
  );
}
