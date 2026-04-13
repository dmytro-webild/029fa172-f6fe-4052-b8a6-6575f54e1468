"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactText from '@/components/sections/contact/ContactText';
import FeatureHoverPattern from '@/components/sections/feature/featureHoverPattern/FeatureHoverPattern';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import HeroBillboardCarousel from '@/components/sections/hero/HeroBillboardCarousel';
import InlineImageSplitTextAbout from '@/components/sections/about/InlineImageSplitTextAbout';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import TestimonialCardFive from '@/components/sections/testimonial/TestimonialCardFive';
import { Droplet, Droplets, Smile, Sparkles, Star, Target } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="expand-hover"
        defaultTextAnimation="entrance-slide"
        borderRadius="pill"
        contentWidth="smallMedium"
        sizing="mediumLarge"
        background="circleGradient"
        cardStyle="solid"
        primaryButtonStyle="gradient"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="normal"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        {
          name: "Services",
          id: "services",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Why Us",
          id: "promise",
        },
        {
          name: "Testimonials",
          id: "testimonials",
        },
        {
          name: "Book Now",
          id: "contact",
        },
      ]}
      brandName="PURE CLINIC"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardCarousel
      background={{
        variant: "radial-gradient",
      }}
      title="Pure Results. Pure Confidence."
      description="Nurse-led aesthetic excellence in Clifton, Bristol. Experience personalized care with 17 years of clinical precision."
      buttons={[
        {
          text: "View Treatments",
          href: "#services",
        },
        {
          text: "Book Consultation",
          href: "#contact",
        },
      ]}
      mediaItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/blurred-illuminated-wooden-hall_1203-1265.jpg?_wi=1",
          imageAlt: "Pure Clinic Aesthetic Interior",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/serene-spa-interior_23-2151945692.jpg",
          imageAlt: "Pure Clinic Aesthetic Interior",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/room-interior-with-bed-massage_23-2150461389.jpg",
          imageAlt: "Pure Clinic Aesthetic Interior",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-woman-holding-product_23-2149168590.jpg",
          imageAlt: "Pure Clinic Aesthetic Interior",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/luxury-modern-apartment-boasts-elegant-furniture-design-generated-by-ai_188544-26999.jpg",
          imageAlt: "Pure Clinic Aesthetic Interior",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/massage-table-with-white-sheets_23-2148531278.jpg",
          imageAlt: "Pure Clinic Aesthetic Interior",
        },
      ]}
    />
  </div>

  <div id="services" data-section="services">
      <FeatureHoverPattern
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={true}
      features={[
        {
          icon: Droplet,
          title: "Dermal Fillers",
          description: "Restore volume and sculpt your features with premium dermal fillers. Bespoke treatments for lips, cheekbones and facial contours.",
        },
        {
          icon: Sparkles,
          title: "Microneedling",
          description: "Harness the power of collagen induction therapy to improve skin texture, tone and radiance.",
        },
        {
          icon: Droplets,
          title: "Mesotherapy",
          description: "Advanced mesotherapy treatments to nourish, hydrate and revitalise your skin from within.",
        },
        {
          icon: Star,
          title: "Profhilo",
          description: "Next-generation hyaluronic acid treatment for intense hydration and lifting.",
        },
        {
          icon: Target,
          title: "Vein Treatment",
          description: "Eliminate unsightly thread veins with advanced, safe, and effective treatments.",
        },
        {
          icon: Smile,
          title: "8-Point Facelift",
          description: "Advanced facial rejuvenation using strategic placement and volumising techniques.",
        },
      ]}
      title="Our Treatments"
      description="Expertly curated aesthetic services designed to restore volume, texture, and natural radiance."
    />
  </div>

  <div id="about" data-section="about">
      <InlineImageSplitTextAbout
      useInvertedBackground={false}
      heading={[
        {
          type: "text",
          content: "Nurse-Led Excellence in Clifton",
        },
        {
          type: "image",
          src: "http://img.b2bpic.net/free-photo/female-doctor-blue-uniform-keeping-arms-crossed-looking-pensive-space-text_176474-19614.jpg",
          alt: "Jayne Molyneux",
        },
      ]}
      buttons={[
        {
          text: "Learn More",
          href: "#promise",
        },
      ]}
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardFive
      textboxLayout="split"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "1",
          name: "Emily N.",
          date: "2025-10-12",
          title: "Patient",
          quote: "I've had a few treatments and I can't recommend them enough. Professional and super friendly!",
          tag: "Verified",
          avatarSrc: "http://img.b2bpic.net/free-photo/portrait-sensual-blond-female-black-dress_613910-10522.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/blurred-illuminated-wooden-hall_1203-1265.jpg?_wi=2",
          imageAlt: "smiling woman happy aesthetic treatment result",
        },
        {
          id: "2",
          name: "Sarah M.",
          date: "2025-11-02",
          title: "Patient",
          quote: "First time having Botox — they made it so easy. I felt totally at ease.",
          tag: "Verified",
          avatarSrc: "http://img.b2bpic.net/free-photo/close-up-doctor-patient-clinic_23-2149103571.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/selective-focus-shot-injection-syringe_181624-47202.jpg",
          imageAlt: "smiling woman happy aesthetic treatment result",
        },
        {
          id: "3",
          name: "Hollie L.",
          date: "2025-11-15",
          title: "Patient",
          quote: "The most professional and friendly clinician, achieved great results tailored to my needs.",
          tag: "Verified",
          avatarSrc: "http://img.b2bpic.net/free-photo/girl-leather-jacket-taking-her-photos-funny-strange-positions_114579-27284.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/person-getting-micro-needling-beauty-treatment_23-2149334260.jpg",
          imageAlt: "smiling woman happy aesthetic treatment result",
        },
        {
          id: "4",
          name: "Georgia T.",
          date: "2025-12-05",
          title: "Patient",
          quote: "I was astounded at the amount of knowledge the practitioner had about these procedures.",
          tag: "Verified",
          avatarSrc: "http://img.b2bpic.net/free-photo/medium-shot-patient-doctor-chatting_23-2149856220.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/caucasian-woman-going-through-microblading-treatment_23-2149102672.jpg",
          imageAlt: "smiling woman happy aesthetic treatment result",
        },
        {
          id: "5",
          name: "Charlotte N.",
          date: "2026-01-10",
          title: "Patient",
          quote: "Amazing! I am so happy with the results of my botox, and the team is fantastic.",
          tag: "Verified",
          avatarSrc: "http://img.b2bpic.net/free-photo/young-blonde-businesswoman-smiling-happy-standing-city_839833-14128.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/female-doctor-blue-uniform-keeping-arms-crossed-looking-pensive-space-text_176474-19614.jpg",
          imageAlt: "smiling woman happy aesthetic treatment result",
        },
      ]}
      title="What Our Patients Say"
      description="Hear from the patients who trusted Pure Clinic for their aesthetic journey."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactText
      useInvertedBackground={false}
      background={{
        variant: "gradient-bars",
      }}
      text="Ready to Feel Pure Confidence? Schedule your consultation with Jayne today. Let's discuss your aesthetic goals and create your treatment plan."
      buttons={[
        {
          text: "Book Your Consultation",
          href: "tel:+441173456789",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseCard
      logoText="PURE CLINIC"
      columns={[
        {
          title: "Contact",
          items: [
            {
              label: "+44 (0)117 345 6789",
              href: "tel:+441173456789",
            },
            {
              label: "hello@pureclininc.co.uk",
              href: "mailto:hello@pureclininc.co.uk",
            },
          ],
        },
        {
          title: "Location",
          items: [
            {
              label: "The Body Centre, Alma Road",
              href: "#",
            },
            {
              label: "Bristol BS8 2DJ",
              href: "#",
            },
          ],
        },
      ]}
      copyrightText="© 2026 Pure Clinic. All treatments delivered by a Registered Nurse."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
