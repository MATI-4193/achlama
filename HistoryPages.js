import { useEffect } from "react";

function HistoryBlocker() {
    useEffect(() => {
        const block = () => {
          window.history.pushState(null, "", window.location.href);
        };
      
        window.history.pushState(null, "", window.location.href);
      
        window.addEventListener("popstate", block);
      
        const preventBack = (e) => {
          e.preventDefault();
          e.returnValue = "";
        };
      
        window.addEventListener("beforeunload", preventBack);
      
        return () => {
          window.removeEventListener("popstate", block);
          window.removeEventListener("beforeunload", preventBack);
        };
      }, []);

  return null;
}

export default HistoryBlocker;