const collectionImages = Array.from({ length: 15 }, (_, i) => ({
  id: i + 1,
  url: `https://picsum.photos/400/300?random=${i + 1}`,
  title: `Collection Image ${i + 1}`,
  description: "Gallery collection image"
}));

export default collectionImages;
