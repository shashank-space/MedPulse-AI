import { useEffect } from "react";

/**
 * Subscribes a page or component to live cross-role workflow changes,
 * both inside the current tab and across multiple browser tabs.
 */
export default function useWorkflowSync(onSync) {
  useEffect(() => {
    if (typeof onSync !== "function") return;

    const handleWorkflow = (event) => {
      onSync(event?.detail?.channel || "all");
    };

    const handleStorage = () => {
      onSync("storage");
    };

    window.addEventListener("medpulse-workflow-updated", handleWorkflow);
    window.addEventListener("storage", handleStorage);

    return () => {
      window.removeEventListener("medpulse-workflow-updated", handleWorkflow);
      window.removeEventListener("storage", handleStorage);
    };
  }, [onSync]);
}
