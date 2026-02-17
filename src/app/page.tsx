import { HeroSection } from "@/components/sections/hero-section";
import { FeaturesSection } from "@/components/sections/features-section";
import { ArchitecturePrinciplesSection } from "@/components/sections/architecture-principles-section";
import { TechnicalArchitectureSection } from "@/components/sections/technical-architecture-section";
import { ProjectShowcaseSection } from "@/components/sections/project-showcase-section";
import { ArchitectureServicesSection } from "@/components/sections/architecture-services-section";
import { TestimonialsSection } from "@/components/sections/testimonials-section";
import { CTASection } from "@/components/sections/cta-section";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { FloatingParticles } from "@/components/ui/floating-particles";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-black text-white overflow-hidden">
      {/* Background effects */}
      <FloatingParticles />
      <div className="fixed inset-0 grid-pattern pointer-events-none" />

      {/* Navigation */}
      <Navbar />

      {/* Main content */}
      <HeroSection />

      <div id="features">
        <FeaturesSection />
      </div>

      <div id="principles">
        <ArchitecturePrinciplesSection />
      </div>

      <div id="technical">
        <TechnicalArchitectureSection />
      </div>

      <div id="showcase">
        <ProjectShowcaseSection />
      </div>

      <div id="services">
        <ArchitectureServicesSection />
      </div>

      <div id="testimonials">
        <TestimonialsSection />
      </div>

      <div id="contact">
        <CTASection />
      </div>

      {/* Footer */}
      <Footer />
    </main>
  );
}
