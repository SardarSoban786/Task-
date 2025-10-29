import { useState } from "react";

export const useImageSplit = () => {
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [splitImages, setSplitImages] = useState<string[]>([]);
  const [rejoinedImage, setRejoinedImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleFileChange = (file: File) => {
    setImage(file);
    setPreview(URL.createObjectURL(file));
    setSplitImages([]);
    setRejoinedImage(null);
  };

  const handleSplitImage = async () => {
    if (!image) return alert("Please upload an image first!");
    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("image", image);

      const res = await fetch("http://localhost:3000/split", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (data.success) {
        setSplitImages(data.images);
        setRejoinedImage(null);
      } else {
        alert(data.message || "Failed to split image");
      }
    } catch (err) {
      console.error(err);
      alert("Error splitting image");
    } finally {
      setLoading(false);
    }
  };

  const handleRejoinImage = async () => {
    setLoading(true);

    try {
      const formData = new FormData();
      // Convert base64 URLs back to blobs
      for (const base64 of splitImages) {
        const blob = await (await fetch(base64)).blob();
        formData.append("images", blob);
      }

      const res = await fetch("http://localhost:3000/join", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (data.success) {
        setRejoinedImage(data.image);
        setSplitImages([]);
      } else {
        alert(data.message || "Failed to rejoin image");
      }
    } catch (err) {
      console.error(err);
      alert("Error rejoining image");
    } finally {
      setLoading(false);
    }
  };

  return {
    image,
    preview,
    splitImages,
    rejoinedImage,
    loading,
    handleFileChange,
    handleSplitImage,
    handleRejoinImage,
  };
};
