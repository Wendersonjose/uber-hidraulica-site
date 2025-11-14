import {
  Header,
  Footer,
  HeroSection,
  AboutSection,
  ServicesSection,
  DifferentialsSection,
  TestimonialsSection,
  LocationSection,
  ContactSection,
} from "@/components";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <DifferentialsSection />
        <TestimonialsSection />
        <LocationSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
