import { createContext, useContext, useEffect, useMemo } from "react";
import io from "socket.io-client";
import { server } from "./constants/config";

const SocketContext = createContext();

const getSocket = () => useContext(SocketContext);

const SocketProvider = ({ children }) => {
  // NOTE: creating the socket instance here with autoConnect:false is safe
  // even if React StrictMode calls this twice in dev - no network connection
  // is actually opened until socket.connect() runs inside the effect below.
  const socket = useMemo(
    () => io(server, { withCredentials: true, autoConnect: false }),
    [],
  );

  useEffect(() => {
    const handleConnect = () => {
      console.log("✅ socket connected:", socket.id);
    };

    const handleConnectError = (err) => {
      // This is the single most useful log for diagnosing "messages only
      // appear after a reload" - if this fires repeatedly, the socket is
      // never authenticating and no realtime events can flow either way.
      console.error("❌ socket connect_error:", err.message);
    };

    const handleDisconnect = (reason) => {
      console.warn("⚠️ socket disconnected:", reason);
    };

    socket.on("connect", handleConnect);
    socket.on("connect_error", handleConnectError);
    socket.on("disconnect", handleDisconnect);

    socket.connect();

    return () => {
      socket.off("connect", handleConnect);
      socket.off("connect_error", handleConnectError);
      socket.off("disconnect", handleDisconnect);
      socket.disconnect();
    };
  }, [socket]);

  return (
    <SocketContext.Provider value={socket}>{children}</SocketContext.Provider>
  );
};

export { SocketProvider, getSocket };
