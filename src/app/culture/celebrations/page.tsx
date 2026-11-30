
import type { Metadata } from "next";

import Navbar from "@/components/Navbar";
import StoryContact from "@/components/StoryContact";
import CultureGalleryPage from "@/components/culture/CultureGalleryPage";

export const metadata: Metadata = {
  title: "Celebrations | FirstNotch Culture",
  description:
    "Celebrations, cultural traditions and memorable moments at FirstNotch Solutions.",
};

// ======================================================
// CELEBRATIONS — 15 CLOUDINARY IMAGES
// ======================================================

const images = [
  "https://res.cloudinary.com/firstnotchsolutions/image/upload/f_auto,q_auto:good,w_1400,c_limit/v1796034644/01.Celebration.jpg",

  "https://res.cloudinary.com/firstnotchsolutions/image/upload/f_auto,q_auto:good,w_1400,c_limit/v1796034644/02.Celebration.jpg",

  "https://res.cloudinary.com/firstnotchsolutions/image/upload/f_auto,q_auto:good,w_1400,c_limit/v1796034645/03.Celebration.jpg",

  "https://res.cloudinary.com/firstnotchsolutions/image/upload/f_auto,q_auto:good,w_1400,c_limit/v1796034645/04.Celebration.jpg",

  "https://res.cloudinary.com/firstnotchsolutions/image/upload/f_auto,q_auto:good,w_1400,c_limit/v1796034648/05.Celebration.jpg",

  "https://res.cloudinary.com/firstnotchsolutions/image/upload/f_auto,q_auto:good,w_1400,c_limit/v1796034650/06.Celebration.jpg",

  "https://res.cloudinary.com/firstnotchsolutions/image/upload/f_auto,q_auto:good,w_1400,c_limit/v1796034646/07.Celebration.jpg",

  "https://res.cloudinary.com/firstnotchsolutions/image/upload/f_auto,q_auto:good,w_1400,c_limit/v1796034647/08.Celebration.jpg",

  "https://res.cloudinary.com/firstnotchsolutions/image/upload/f_auto,q_auto:good,w_1400,c_limit/v1796034651/09.Celebration.jpg",

  "https://res.cloudinary.com/firstnotchsolutions/image/upload/f_auto,q_auto:good,w_1400,c_limit/v1796034650/10.Celebration.jpg",

  "https://res.cloudinary.com/firstnotchsolutions/image/upload/f_auto,q_auto:good,w_1400,c_limit/v1796034894/11.Celebrations.jpg",

  "https://res.cloudinary.com/firstnotchsolutions/image/upload/f_auto,q_auto:good,w_1400,c_limit/v1796034923/12.Celebrations.jpg",

  "https://res.cloudinary.com/firstnotchsolutions/image/upload/f_auto,q_auto:good,w_1400,c_limit/v1796034995/13.Celebrations.jpg",

  "https://res.cloudinary.com/firstnotchsolutions/image/upload/f_auto,q_auto:good,w_1400,c_limit/v1796035035/14.Celebrations.jpg",

  "https://res.cloudinary.com/firstnotchsolutions/image/upload/f_auto,q_auto:good,w_1400,c_limit/v1796035065/15.Celebrations.jpg",

].map((src, index) => ({
  src,
  title: `Celebration ${String(index + 1).padStart(2, "0")}`,
  description: "Moments worth remembering.",
}));

// ======================================================
// CELEBRATIONS PAGE
// ======================================================

export default function CelebrationsPage() {
  return (
    <>
      <Navbar />

      <CultureGalleryPage
        eyebrow="Celebrating Together"
        title="Moments worth remembering."
        highlightedWord="remembering."
        description="From cultural celebrations to everyday milestones, these are some of the moments that bring the FirstNotch team together."
        images={images}
      />

      <StoryContact />
    </>
  );
}
