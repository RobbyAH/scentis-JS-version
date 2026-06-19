"use client";

import { useEffect, useState } from "react";

interface CountdownTimerProps {
  targetDate: Date;
  onExpire?: () => void;
}

export default function CountdownTimer({
  targetDate,
  onExpire,
}: CountdownTimerProps) {
  const [timeLeft, setTimeLeft] = useState<{
    hours: number;
    minutes: number;
    seconds: number;
  }>({ hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date().getTime();
      const target = new Date(targetDate).getTime();
      const difference = target - now;

      if (difference <= 0) {
        setTimeLeft({ hours: 0, minutes: 0, seconds: 0 });
        if (onExpire) onExpire();
        return;
      }

      const hours = Math.floor(
        (difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
      );
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      setTimeLeft({ hours, minutes, seconds });
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, [targetDate, onExpire]);

  const formatTime = (value: number) => value.toString().padStart(2, "0");

  return (
    <div className="flex items-center space-x-2 text-2xl font-mono font-bold text-orange-500">
      <div className="bg-gray-800 px-3 py-2 rounded-md">
        {formatTime(timeLeft.hours)}
      </div>
      <span className="text-gray-400">:</span>
      <div className="bg-gray-800 px-3 py-2 rounded-md">
        {formatTime(timeLeft.minutes)}
      </div>
      <span className="text-gray-400">:</span>
      <div className="bg-gray-800 px-3 py-2 rounded-md">
        {formatTime(timeLeft.seconds)}
      </div>
    </div>
  );
}
