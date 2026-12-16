
import type { Metadata } from "next";

import Navbar from "@/components/Navbar";
import StoryContact from "@/components/StoryContact";
import CultureGalleryPage from "@/components/culture/CultureGalleryPage";

export const metadata: Metadata = {
  title: "Our People | FirstNotch Culture",
  description:
    "Meet the people behind FirstNotch Solutions in Sri Lanka. Discover our talented teams, diverse backgrounds, shared values and people-first workplace culture.",
};
// ======================================================
// OUR PEOPLE — 10 CLOUDINARY IMAGES
// ======================================================

const images = [
  "https://res.cloudinary.com/firstnotchsolutions/image/upload/f_auto,q_auto:good,w_1400,c_limit/v1796037029/01.Our_People.jpg",

  "https://res.cloudinary.com/firstnotchsolutions/image/upload/f_auto,q_auto:good,w_1400,c_limit/v1796211125/02.Sales.jpg",

  "https://res.cloudinary.com/firstnotchsolutions/image/upload/f_auto,q_auto:good,w_1400,c_limit/v1796037010/03.Our_People.jpg",

  "https://res.cloudinary.com/firstnotchsolutions/image/upload/f_auto,q_auto:good,w_1400,c_limit/v1796037011/04.Our_People.jpg",
  "https://res.cloudinary.com/firstnotchsolutions/image/upload/f_auto,q_auto:good,w_1400,c_limit/v1796211124/05.Sales.jpg",
  "https://res.cloudinary.com/firstnotchsolutions/image/upload/f_auto,q_auto:good,w_1400,c_limit/v1796211125/07.Sales.jpg",
  "https://res.cloudinary.com/firstnotchsolutions/image/upload/f_auto,q_auto:good,w_1400,c_limit/v1796037014/05.Our_People.webp",

  "https://res.cloudinary.com/firstnotchsolutions/image/upload/f_auto,q_auto:good,w_1400,c_limit/v1796211125/07.Sales.jpg",



  "https://res.cloudinary.com/firstnotchsolutions/image/upload/f_auto,q_auto:good,w_1400,c_limit/v1796037021/08.Our_People.jpg",

  "https://res.cloudinary.com/firstnotchsolutions/image/upload/f_auto,q_auto:good,w_1400,c_limit/v1796037023/09.Our_People.jpg",

  "https://res.cloudinary.com/firstnotchsolutions/image/upload/f_auto,q_auto:good,w_1400,c_limit/v1796037026/10.Our_People.jpg",

].map((src, index) => ({
  src,
  title: `Our People ${String(index + 1).padStart(2, "0")}`,
  description: "The people behind FirstNotch.",
}));

// ======================================================
// OUR PEOPLE PAGE
// ======================================================

export default function OurPeoplePage() {
  return (
    <>
      <Navbar />

      <CultureGalleryPage
        eyebrow="People of FirstNotch"
        title="The heart of FirstNotch."
        highlightedWord="FirstNotch."
        description="Different personalities, skills and experiences come together to shape the team behind FirstNotch."
        images={images}
      />

      <StoryContact />
    </>
  );
}
