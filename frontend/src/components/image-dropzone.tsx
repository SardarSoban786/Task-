import React from "react";
import { Upload } from "lucide-react";

interface Props {
  preview: string | null;
  onFileSelect: (file: File) => void;
}

const ImageDropzone: React.FC<Props> = ({ preview, onFileSelect }) => {
  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) onFileSelect(file);
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) =>
    e.preventDefault();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) onFileSelect(file);
  };

  return (
    <div
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      className="w-full border-2 border-dashed border-gray-300 rounded-xl p-6 text-center cursor-pointer hover:border-blue-400 transition"
      onClick={() => document.getElementById("fileInput")?.click()}
    >
      {preview ? (
        <img
          src={preview}
          alt="Uploaded"
          className="mx-auto rounded-lg shadow-md max-h-64 object-contain"
        />
      ) : (
        <div className="flex flex-col items-center justify-center text-gray-500">
          <Upload className="h-10 w-10 mb-2 text-gray-400" />
          <p>Drag & Drop your image here, or click to upload</p>
        </div>
      )}
      <input
        id="fileInput"
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFileChange}
      />
    </div>
  );
};

export default ImageDropzone;
