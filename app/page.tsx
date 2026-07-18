import { BeforeAfterGallery } from "@/components/sections/BeforeAfterGallery";
import { FAQ } from "@/components/sections/FAQ";
import { GoogleReviews } from "@/components/sections/GoogleReviews";
import { Hero } from "@/components/sections/Hero";
import { QuoteForm } from "@/components/sections/QuoteForm";
import { RoofingProcess } from "@/components/sections/RoofingProcess";
import { Services } from "@/components/sections/Services";
import { TrustedBy } from "@/components/sections/TrustedBy";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";

export default function HomePage() {
  return (
    <main id="main-content">
      <Hero />
      <TrustedBy />
      <Services />
      <WhyChooseUs />
      <RoofingProcess />
      <BeforeAfterGallery />
      <GoogleReviews />
      <FAQ />
      <QuoteForm />
    </main>
  );
}
