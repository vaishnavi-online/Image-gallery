import React, { useState } from "react";
import ImageCard from "../component/ImageCard";
import collectionImages from "../data/collectionImages";

const Collection = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <>
      <h1 className="title">Image Collection</h1>

      {}
      <div className="preview-container">
        {selectedImage ? (
          <div className="preview-card">
            <img src={selectedImage.url} alt={selectedImage.title} />
            <h3>{selectedImage.title}</h3>
            <p>{selectedImage.description}</p>
          </div>
        ) : (
          <div className="preview-card empty">
            <p>Click an image to preview</p>
          </div>
        )}
      </div>

      {}
      <div className="collection-scroll">
        <div className="gallery">
          {collectionImages.map((img) => (
            <ImageCard
              key={img.id}
              image={img}
              onClick={setSelectedImage}
            />
          ))}
        </div>
      </div>
    </>
  );
};

export default Collection;
