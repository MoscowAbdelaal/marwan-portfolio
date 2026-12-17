import Companion from "@/components/Companion";
import { Journey, AfterHours } from "@/components/Journey";
import Activity from "@/components/Activity";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Certifications from "@/components/Certifications";
import AgentChat from "@/components/AgentChat";
import FutureWork from "@/components/FutureWork";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <Projects />
      <About />
      <Journey />
      <Skills />
      <Activity />
      <Experience />
      <Certifications />
      <AgentChat />
      <FutureWork />
      <AfterHours />
      <Contact />
      <Companion />
    </>
  );
}