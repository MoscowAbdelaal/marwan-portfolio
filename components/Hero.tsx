import { FaGithub as Github, FaLinkedin as Linkedin } from "react-icons/fa";
import { profile } from "@/lib/data/profile";
import { ArrowDown, ArrowUpRight, Mail, Sparkles } from "lucide-react";
import Sculpture from "./Sculpture";

export default function Hero() {
  return (
    <section id="top" className="intro">
      <div className="introInner">
        <div className="introCopy">
          <div className="eyebrow"><i /> Software engineer in Cairo</div>
          <h1>Marwan<br/><span>Abdelaal</span></h1>
          <p>My teammates call me Moscow. I build full-stack apps and AI tools, and I led the eight-person team behind WAYORA.</p>
          <div className="actions">
            <a href="#projects">See my work <ArrowDown /></a>
            <a href="#agent"><Sparkles /> Try Moscow AI</a>
          </div>
          <div className="socials">
            <a href={profile.github} aria-label="GitHub"><Github /></a>
            <a href={profile.linkedin} aria-label="LinkedIn"><Linkedin /></a>
            <a href={"mailto:" + profile.email} aria-label="Email"><Mail /></a>
            <a href="/cv/Marwan_Abdelaal_CV.pdf" target="_blank" rel="noopener noreferrer">Download CV <ArrowUpRight /></a>
          </div>
        </div>
        <div className="art"><Sculpture /></div>
      </div>
    </section>
  );
}
