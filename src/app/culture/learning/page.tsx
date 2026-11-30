
import type { Metadata } from "next";

import Navbar from "@/components/Navbar";
import StoryContact from "@/components/StoryContact";
import CultureGalleryPage from "@/components/culture/CultureGalleryPage";

export const metadata: Metadata = {
  title: "Learning Together | FirstNotch Culture",
  description:
    "Learning, knowledge sharing and professional growth at FirstNotch Solutions.",
};

// ======================================================
// LEARNING — 10 CLOUDINARY IMAGES
// ======================================================

const images = [
  "https://res.cloudinary.com/firstnotchsolutions/image/upload/f_auto,q_auto:good,w_1400,c_limit/v1796040491/01.Learning.jpg",

  "https://res.cloudinary.com/firstnotchsolutions/image/upload/f_auto,q_auto:good,w_1400,c_limit/v1796040499/02.Learning.jpg",

  "https://res.cloudinary.com/firstnotchsolutions/image/upload/f_auto,q_auto:good,w_1400,c_limit/v1796040495/03.Learning.jpg",

  "https://res.cloudinary.com/firstnotchsolutions/image/upload/f_auto,q_auto:good,w_1400,c_limit/v1796040506/04.Learning.jpg",

  "https://res.cloudinary.com/firstnotchsolutions/image/upload/f_auto,q_auto:good,w_1400,c_limit/v1796040502/05.Learning.jpg",

  "https://res.cloudinary.com/firstnotchsolutions/image/upload/f_auto,q_auto:good,w_1400,c_limit/v1796040509/06.Learning.jpg",

  "https://res.cloudinary.com/firstnotchsolutions/image/upload/f_auto,q_auto:good,w_1400,c_limit/v1796040453/07.Learning.jpg",

  "https://res.cloudinary.com/firstnotchsolutions/image/upload/f_auto,q_auto:good,w_1400,c_limit/v1796040455/08.Learning.jpg",

  "https://res.cloudinary.com/firstnotchsolutions/image/upload/f_auto,q_auto:good,w_1400,c_limit/v1796040458/09.Learning.jpg",

  "https://res.cloudinary.com/firstnotchsolutions/image/upload/f_auto,q_auto:good,w_1400,c_limit/v1796040461/10.Learning.jpg",

].map((src, index) => ({
  src,
  title: `Learning ${String(index + 1).padStart(2, "0")}`,
  description: "Share. Learn. Grow.",
}));

// ======================================================
// LEARNING PAGE
// ======================================================

export default function LearningPage() {
  return (
    <>
      <Navbar />

      <CultureGalleryPage
        eyebrow="Growth at FirstNotch"
        title="Share. Learn. Grow."
        highlightedWord="Grow."
        description="Growth happens faster when knowledge is shared. These moments represent learning, collaboration and development across the FirstNotch team."
        images={images}
      />

      <StoryContact />
    </>
  );
}
