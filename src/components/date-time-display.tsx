"use client";

import { useState, useEffect } from 'react';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';

export function DateTimeDisplay() {
  const [currentDateTime, setCurrentDateTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentDateTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formattedDate = format(currentDateTime, "eeee, d 'de' MMMM 'de' yyyy", { locale: es });
  const formattedTime = format(currentDateTime, "h:mm:ss a");

  return (
    <div className="mt-4 text-center text-muted-foreground">
      <p className="text-lg">{formattedDate}</p>
      <p className="text-2xl font-bold text-foreground">{formattedTime}</p>
    </div>
  );
}
