import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { Values } from "@/components/values";
import { Timeline } from "@/components/timeline";
import { Projects } from "@/components/projects";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <div className="page-glow min-h-screen">
      <Header />
      <main>
        <Hero />
        <Values />
        <div className="shell">
          <div className="gradient-rule" aria-hidden="true" />
        </div>
        <Timeline />
        <div className="shell">
          <div className="gradient-rule" aria-hidden="true" />
        </div>
        <Projects />
      </main>
      <Footer />
    </div>
  );
}
