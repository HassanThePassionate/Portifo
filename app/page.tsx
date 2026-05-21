import About from "@/components/About";
import Contact from "@/components/Contact";
import Cursor from "@/components/Cursor";
import ExperienceTimeline from "@/components/ExperienceTimeline";
import FeaturedWork from "@/components/FeaturedWork";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Navigation from "@/components/Navigation";
import Services from "@/components/Services";
import SmoothScroll from "@/components/SmoothScroll";
import Stats from "@/components/Stats";
import Testimonials from "@/components/Testimonials";
import ThemeProvider from "@/components/ThemeProvider";
import WritingShowcase from "@/components/WritingShowcase";

export default function Page() {
  return (
    <ThemeProvider>
      <SmoothScroll />
      <Cursor />
      <Navigation />
      <main className="relative">
        <Hero />
        <About />
        <FeaturedWork />
        <WritingShowcase />
        <Stats />
        <Services />
        <ExperienceTimeline />
        <Testimonials />
        <Contact />
        <Footer />
      </main>
    </ThemeProvider>
  );
}
