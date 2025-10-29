import React from "react";
import { RefreshCw } from "lucide-react";

interface Props {
  images: string[];
  onRejoin: () => void;
  loading: boolean;
}

const SplitPreview: React.FC<Props> = ({ images, onRejoin, loading }) => {
  return (
    <>
      <div className="mt-6 grid grid-cols-3 gap-4">
        {images.map((url, i) => (
          <img
            key={i}
            src={url}
            alt={`Part ${i + 1}`}
            className="rounded-lg shadow-sm border border-gray-200 hover:scale-105 transition-transform"
          />
        ))}
      </div>

      <button
        onClick={onRejoin}
        disabled={loading}
        className="mt-6 px-6 py-3 flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white rounded-xl shadow-md transition disabled:bg-gray-400"
      >
        <RefreshCw className="h-5 w-5" />
        {loading ? "Rejoining..." : "Rejoin Image"}
      </button>
    </>
  );
};

export default SplitPreview;
