import { Loader2 } from "lucide-react";

const FullScreenLoader = () => {
  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-t-purple-02/90">
      <Loader2 className="h-16 w-16 animate-spin text-white" />
    </div>
  );
};

export default FullScreenLoader;
