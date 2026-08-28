import { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";

const useErrors = (errors = []) => {
  useEffect(() => {
    errors.forEach(({ isError, error, fallback }) => {
      if (isError) {
        if (fallback) fallback();
        else {
          const message =
            error?.data?.message ||
            error?.message ||
            (typeof error === "string" ? error : "Something went wrong");
          toast.error(message);
        }
      }
    });
  }, [errors]);
};

const useAsyncMutation = (mutatationHook) => {
  const [isLoading, setIsLoading] = useState(false);
  const [data, setData] = useState(null);

  const [mutate] = mutatationHook();

  const executeMutation = async (toastMessage, ...args) => {
    setIsLoading(true);
    const toastId = toast.loading(toastMessage || "Updating data...");

    try {
      const res = await mutate(...args);

      if (res.data) {
        toast.success(res.data.message || "Updated data successfully", {
          id: toastId,
        });
        setData(res.data);
      } else {
        toast.error(res?.error?.data?.message || "Something went wrong", {
          id: toastId,
        });
      }
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong", { id: toastId });
    } finally {
      setIsLoading(false);
    }
  };

  return [executeMutation, isLoading, data];
};

// FIXED: previously this effect depended on `[socket, handlers]`, and every
// caller (Chat.jsx, AppLayout.jsx) passed a brand-new `{ event: fn }` object
// literal on every render. That made this effect tear down and re-attach
// every socket listener on every single render (including every keystroke).
//
// Now the handlers are kept in a ref that's always current, and the actual
// socket.on/socket.off subscription only re-runs when `socket` changes or
// the *set of event names* changes - not on every render. Callers no longer
// need to memoize the handlers object themselves.
const useSocketEvents = (socket, handlers) => {
  const handlersRef = useRef(handlers);

  useEffect(() => {
    handlersRef.current = handlers;
  });

  const eventNames = Object.keys(handlers);
  const eventNamesKey = eventNames.join(",");

  useEffect(() => {
    if (!socket) return;

    const boundListeners = {};

    eventNames.forEach((event) => {
      const listener = (...args) => handlersRef.current[event]?.(...args);
      boundListeners[event] = listener;
      socket.on(event, listener);
    });

    return () => {
      eventNames.forEach((event) => {
        socket.off(event, boundListeners[event]);
      });
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [socket, eventNamesKey]);
};

export { useErrors, useAsyncMutation, useSocketEvents };
