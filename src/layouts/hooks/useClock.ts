import { useEffect, useState } from "react";

export function useClock(): string {
  const [time, setTime] = useState(() => currentTime());
  useEffect(() => {
    const id = setInterval(() => setTime(currentTime()), 30000);
    return () => clearInterval(id);
  }, []);
  return time;
}

function currentTime(): string {
  const n = new Date();
  return (
    n.getHours().toString().padStart(2, "0") +
    ":" +
    n.getMinutes().toString().padStart(2, "0")
  );
}
