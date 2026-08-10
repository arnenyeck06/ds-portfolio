import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";
import ProjectGrid from "@/components/ProjectGrid";
import { projects } from "@/lib/projects";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <section className="mx-auto max-w-5xl px-6 pb-24">
          <ProjectGrid projects={projects} />
        </section>
      </main>
      <Footer />
    </>
  );
}
