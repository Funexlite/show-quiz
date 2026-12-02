import { useEffect, useEffectEvent, useState } from "react";

// Counts down from `seconds` while `running` is true, then calls onExpire.
export function useCountdown(seconds, running, onExpire) {
  const [left, setLeft] = useState(seconds);

  const expire = useEffectEvent(onExpire);

  useEffect(() => {
    if (!running) return;
    const deadline = Date.now() + seconds * 1000;
    const id = setInterval(() => {
      const remaining = Math.max(0, (deadline - Date.now()) / 1000);
      setLeft(remaining);
      if (remaining === 0) {
        clearInterval(id);
        expire();
      }
    }, 100);
    return () => clearInterval(id); // when `running` turns false, the display freezes here
  }, [running, seconds]);

  return left;
}
