"use client"
import { useState,useEffect,createContext,useContext, } from "react";

import { useAuth } from "@clerk/nextjs";
import { io, type Socket } from "socket.io-client";

type SocketContextType = {
    socket: Socket | null;
    isConnected: boolean;
};

const SocketContext = createContext<SocketContextType>({
    socket: null,
    isConnected: false,
});

export const useSocket = () => useContext(SocketContext);

export const SocketProvider = ({ children }: {children : React.ReactNode}) => {
    const { getToken, userId } = useAuth();
    const [socket, setSocket] = useState<Socket | null>(null);
    const [isConnected, setIsConnected] = useState(false);

    useEffect(() => {
        if (!userId) return;

        const client = io(process.env.NEXT_PUBLIC_SOCKET_URL || "http://127.0.0.1:8000", {
            transports: ["websocket"],
            auth: async (callback) => {
                try {
                    callback({ token: await getToken() });
                } catch {
                    callback({ token: null });
                }
            },
        });
        client.on("connect", () => {
            setIsConnected(true);
        });
        client.on("disconnect", () => {
            setIsConnected(false);
        });
        setSocket(client);
        return () => {
            client.disconnect();
        };
    }, [getToken, userId]);

    return <SocketContext.Provider value={{ socket: userId ? socket : null, isConnected: !!userId && isConnected }}>{children}</SocketContext.Provider>;
};
