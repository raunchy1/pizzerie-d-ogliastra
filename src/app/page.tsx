import { Hero } from "@/components/home/hero";
import { Story } from "@/components/home/story";
import { Experience } from "@/components/home/experience";
import { Philosophy } from "@/components/home/philosophy";
import { Ingredients } from "@/components/home/ingredients";
import { Team } from "@/components/home/team";
import { Oven } from "@/components/home/oven";
import { SignaturePizzas } from "@/components/home/signature-pizzas";
import { GallerySection } from "@/components/home/gallery-section";
import { Reviews } from "@/components/home/reviews";
import { Location } from "@/components/home/location";
import { ReservationSection } from "@/components/home/reservation-section";
import { FaqSection } from "@/components/home/faq-section";
import { InstagramGallery } from "@/components/home/instagram-gallery";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Story />
      <Experience />
      <Philosophy />
      <Ingredients />
      <Team />
      <Oven />
      <SignaturePizzas />
      <GallerySection />
      <Reviews />
      <Location />
      <ReservationSection />
      <FaqSection />
      <InstagramGallery />
    </>
  );
}