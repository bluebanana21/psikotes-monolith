import { useEffect, useRef, useState } from "react";

interface UseWebscoketDataOptions<T> {
  fetchUrl: string;
  wsUrl: string;
  wsInitMessage?: object;
  messageTypes?: string[];
}

export function useWebSocketData<T>({
  fetchUrl,
  wsUrl,
  wsInitMessage = { type: "GET_INITIAL_DATA" },
  messageTypes,
}: UseWebscoketDataOptions<T>) {
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState<Error | null>(null);
  const wsRef = useRef<WebSocket | null>(null);

  useEffect(() => {
    fetch(fetchUrl)
      .then((res) => res.json())
      .then(setData)
      .catch(setError);

    const ws = new WebSocket(wsUrl);
    wsRef.current = ws;

    ws.onopen = () => ws.send(JSON.stringify(wsInitMessage));

    ws.onmessage = (event) => {
      try {
        const msg = JSON.parse(event.data);
        const types = messageTypes ?? ["INITIAL_DATA"];
        if (types.includes(msg.type)) {
          setData(msg.payload);
        }
      } catch (error) {}
    };

    ws.onerror = (error) => setError(new Error("Websocket error"));

    return () => ws.close();
  }, [fetchUrl, wsUrl]);

  return { data, error, wsRef };
}
