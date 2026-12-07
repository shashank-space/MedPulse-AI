import { WifiOff } from "lucide-react";
import useOnlineStatus from "../../hooks/useOnlineStatus";

function OfflineBanner() {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      className="flex items-center justify-center gap-2 bg-amber-500 px-4 py-2 text-xs font-semibold text-white"
    >
      <WifiOff size={15} />
      <span>
        You are currently offline. Changes will be saved locally until connection resumes.
      </span>
    </div>
  );
}

export default OfflineBanner;
