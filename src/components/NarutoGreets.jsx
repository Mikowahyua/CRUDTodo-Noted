"use client";

import Lottie from "lottie-react";
import { useEffect, useState } from "react";

export default function NarutoGreets() {
  const [animationData, setAnimationData] = useState(null);

  useEffect(() => {
    fetch("/naruto greets.json")
      .then((res) => res.json())
      .then(setAnimationData)
      .catch(console.error);
  }, []);

  if (!animationData) return null;

  return (
    <div className="w-48">
      <Lottie
        animationData={animationData}
        loop={true}
      />
    </div>
  );
}
