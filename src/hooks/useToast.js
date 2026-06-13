import { useEffect, useState } from "react";

export function useToast(duration = 4200) {
  const [toastMessage, setToastMessage] = useState("");

  useEffect(() => {
    if (!toastMessage) {
      return undefined;
    }

    const timeoutId = window.setTimeout(() => {
      setToastMessage("");
    }, duration);

    return () => window.clearTimeout(timeoutId);
  }, [duration, toastMessage]);

  return {
    toastMessage,
    showToast: setToastMessage,
    clearToast: () => setToastMessage(""),
  };
}
