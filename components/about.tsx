"use client";

import React from "react";
import SectionHeading from "./section-heading";
import { motion } from "framer-motion";
import { useSectionInView } from "@/lib/hooks";
import BurstBload from "./burst-bload";

export default function About() {
  const { ref } = useSectionInView("About");

  return (
    <motion.section
      ref={ref}
      className="mb-28 max-w-[45rem] text-center leading-8 sm:mb-40 scroll-mt-28"
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.175 }}
      id="about"
    >
      <div className="flex justify-center">
        <SectionHeading>👨‍💻 About Me</SectionHeading>
        <BurstBload />
      </div>
      <p>
        Hi, I’m Renaldy, a dedicated {" "}
        <span className="font-medium">full-stack developer </span> with a strong passion for building impactful web applications. Over the past 3 years, I’ve worked on various projects including recruitment, procurement, and enterprise systems using Laravel, React.js, and Flutter. I enjoy turning complex business needs into simple, effective digital solutions that enhance user experience and business performance.
      </p>
    </motion.section>
  );
}
