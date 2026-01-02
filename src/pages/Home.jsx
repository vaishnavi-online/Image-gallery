import React, { useState } from "react";
import ImageCard from "../component/ImageCard";
import ImageModal from "../component/ImageModal";
import images from "../data/images";

const Home = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <>
      <h1 className="title">Dynamic Image Gallery</h1>

      <div className="gallery">
        {images.map((img) => (
          <ImageCard
            key={img.id}
            image={img}
            onClick={setSelectedImage}
          />
        ))}
      </div>

      <ImageModal
        image={selectedImage}
        onClose={() => setSelectedImage(null)}
      />
    </>
  );
};

export default Home;
