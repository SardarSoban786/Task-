import React from "react";
import { Scissors } from "lucide-react";
import ImageDropzone from "./components/image-dropzone";
import SplitPreview from "./components/split-preview";
import RejoinedPreview from "./components/rejoined-preview";
import { useImageSplit } from "./hooks/use-image-split";

const App: React.FC = () => {
  const {
    preview,
    splitImages,
    rejoinedImage,
    loading,
    handleFileChange,
    handleSplitImage,
    handleRejoinImage,
  } = useImageSplit();

  return (
    <div className="flex flex-col items-center justify-center p-8 bg-linear-to-b from-gray-50 to-gray-100 rounded-3xl shadow-md max-w-2xl mx-auto mt-10">
      <h2 className="text-2xl font-semibold text-gray-800 mb-6">
        Image Splitter & Rejoiner
      </h2>

      {/* Dropzone */}
      <ImageDropzone preview={preview} onFileSelect={handleFileChange} />

      {/* Split button */}
      {preview && !splitImages.length && !rejoinedImage && (
        <button
          onClick={handleSplitImage}
          disabled={loading}
          className="mt-6 px-6 py-3 flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl shadow-md transition disabled:bg-gray-400"
        >
          <Scissors className="h-5 w-5" />
          {loading ? "Splitting..." : "Split Image"}
        </button>
      )}

      {/* Split parts */}
      {splitImages.length > 0 && (
        <SplitPreview
          images={splitImages}
          onRejoin={handleRejoinImage}
          loading={loading}
        />
      )}

      {/* Final joined image */}
      {rejoinedImage && <RejoinedPreview image={rejoinedImage} />}
    </div>
  );
};

export default App;
