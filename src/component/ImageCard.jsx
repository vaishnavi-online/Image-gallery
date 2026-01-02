import React from "react";

const ImageCard = ({ image, onClick }) => {
  return (
    <div className="image-card" onClick={() => onClick(image)}>
      <img src={image.url} alt={image.title} />
      <h3>{image.title}</h3>
      <p>{image.description}</p>
    </div>
  );
};

export default ImageCard;
