
import type { Metadata } from "next";

import Navbar from "@/components/Navbar";
import StoryContact from "@/components/StoryContact";
import CultureGalleryPage from "@/components/culture/CultureGalleryPage";

export const metadata: Metadata = {
  title: "Teamwork at FirstNotch | FirstNotch Culture",
  description:
    "Explore teamwork, collaboration and everyday team moments at FirstNotch Solutions.",
};

// ======================================================
// TEAMWORK — CLOUDINARY IMAGES
// ======================================================

const images = [
  "https://res.cloudinary.com/firstnotchsolutions/image/upload/f_auto,q_auto:good,w_1400,c_limit/v1796031815/01.teamwork.jpg",
  "https://res.cloudinary.com/firstnotchsolutions/image/upload/f_auto,q_auto:good,w_1400,c_limit/v1796031802/02.teamwork.jpg",
  "https://res.cloudinary.com/firstnotchsolutions/image/upload/f_auto,q_auto:good,w_1400,c_limit/v1796031803/03.teamwork.jpg",
  "https://res.cloudinary.com/firstnotchsolutions/image/upload/f_auto,q_auto:good,w_1400,c_limit/v1796031804/04.teamwork.jpg",
  "https://res.cloudinary.com/firstnotchsolutions/image/upload/f_auto,q_auto:good,w_1400,c_limit/v1796031806/05.teamwork.jpg",
  "https://res.cloudinary.com/firstnotchsolutions/image/upload/f_auto,q_auto:good,w_1400,c_limit/v1796031817/06.teamwork.jpg",
  "https://res.cloudinary.com/firstnotchsolutions/image/upload/f_auto,q_auto:good,w_1400,c_limit/v1796031809/07.teamwork.jpg",
  "https://res.cloudinary.com/firstnotchsolutions/image/upload/f_auto,q_auto:good,w_1400,c_limit/v1796031811/08.teamwork.jpg",
  "https://res.cloudinary.com/firstnotchsolutions/image/upload/f_auto,q_auto:good,w_1400,c_limit/v1796031813/09.teamwork.jpg",
  "https://res.cloudinary.com/firstnotchsolutions/image/upload/f_auto,q_auto:good,w_1400,c_limit/v1796031808/10.teamwork.jpg",
].map((src, index) => ({
  src,
  title: `Teamwork ${String(index + 1).padStart(2, "0")}`,
  description: "Different strengths. One shared goal.",
}));

// ======================================================
// TEAMWORK PAGE
// ======================================================

export default function TeamworkPage() {
  return (
    <>
      <Navbar />

      <CultureGalleryPage
        eyebrow="Together at FirstNotch"
        title="Different strengths. One team."
        highlightedWord="One team."
        description="Collaboration at FirstNotch is built around people sharing ideas, solving problems and helping each other deliver better work."
        images={images}
      />

      <StoryContact />
    </>
  );
}
