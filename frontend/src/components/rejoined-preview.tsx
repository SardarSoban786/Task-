import React from "react";

const RejoinedPreview: React.FC<{ image: string }> = ({ image }) => (
  <div className="mt-8">
    <img
      src={image}
      alt="Rejoined"
      className="rounded-lg shadow-lg max-h-80 object-contain"
    />
  </div>
);

export default RejoinedPreview;
