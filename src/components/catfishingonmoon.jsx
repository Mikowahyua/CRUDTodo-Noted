"use client";

import Lottie from "lottie-react";
import { useEffect, useState } from "react";

export default function CatFishingOnMoon() {
  const [animationData, setAnimationData] = useState(null);

  useEffect(() => {
    fetch("/Cat.json")
      .then((res) => res.json())
      .then(setAnimationData)
      .catch(console.error);
  }, []);

  if (!animationData) return null;

  return (
    <div className="w-56 mb-6">
      <Lottie animationData={animationData} loop />
    </div>
  );
}
