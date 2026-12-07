import { useEffect } from "react";
import socketService from "../services/socket/socketService";

export default function useSocket(event, handler) {
  useEffect(() => {
    if (!event || typeof handler !== "function") return;
    socketService.connect();
    const unsubscribe = socketService.on(event, handler);
    return () => {
      unsubscribe();
    };
  }, [event, handler]);
}
