import { useEffect, useState } from "react";
import "../campusOverview.css";

const campusPhotos = Object.values(
  import.meta.glob("../assets/campusOverviewImgs/Campus Photos/*.jpg", {
    eager: true,
    import: "default",
    query: "?url",
  })
);

export default function CampusOverview() {
  const [photos] = useState(() => {
    const shuffled = [...campusPhotos];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  });
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (photos.length < 2) return;

    const timer = setInterval(() => {
      setIndex((current) => (current + 1) % photos.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [photos]);

  return (
    <div className="page">
      <h1>Campus Overview</h1>
      <div className="image-page">
        {photos.length > 0 && (
          <img src={photos[index]} alt="Campus view" className="image" />
        )}
      </div>
    </div>
  );
}
