// The module allows one connection per player. When bommo is opened in another
// tab of this browser (say, by scanning a second drink), the newest tab takes
// over and the older ones let go.
// https://developer.mozilla.org/en-US/docs/Web/API/BroadcastChannel
import { useEffect, useState } from "react";

// How long older tabs get to disconnect before this one connects
const HANDOVER_MS = 300;

export function useNewestTab() {
  const [status, setStatus] = useState<"claiming" | "newest" | "replaced">(
    "claiming",
  );

  useEffect(() => {
    const claimedAt = performance.timeOrigin + performance.now();
    const channel = new BroadcastChannel("bommo-tab");
    const timer = setTimeout(
      () => setStatus((s) => (s === "claiming" ? "newest" : s)),
      HANDOVER_MS,
    );
    channel.onmessage = (event: MessageEvent<number>) => {
      // Tabs opening at the same moment hear each other; only the older yields
      if (event.data > claimedAt) setStatus("replaced");
    };
    channel.postMessage(claimedAt);

    return () => {
      clearTimeout(timer);
      channel.close();
    };
  }, []);

  return status;
}
