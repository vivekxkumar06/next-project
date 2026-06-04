"use client";

import React from "react";
import { StickyScroll } from "./ui/sticky-scroll-reveal";

const musicSchoolContent = [
  {
    title: "Expert Music Instructors",
    description:
      "Learn from experienced musicians who provide personalized guidance and help you build a strong foundation in music. Our instructors focus on practical learning, technique improvement, and individual growth so that every student can progress with confidence and achieve their musical goals.",
    content: (
      <div className="flex h-[260px] w-[380px] items-center justify-center rounded-3xl bg-gradient-to-br from-cyan-500 to-emerald-500 shadow-2xl">
        {/* <h3 className="text-2xl font-bold text-white">
          Expert Instructors
        </h3> */}
      </div>
    ),
  },
  {
    title: "Live Interactive Classes",
    description:
      "Join engaging live sessions where you can interact directly with instructors, ask questions, and receive real-time feedback. These interactive classes help you learn faster, stay motivated, and improve your performance through consistent practice.",
    content: (
      <div className="flex h-[260px] w-[380px] items-center justify-center rounded-3xl bg-gradient-to-br from-purple-500 to-pink-500 shadow-2xl">
       
      </div>
    ),
  },
  {
    title: "Structured Learning Path",
    description:
      "Follow a carefully designed curriculum that takes you from beginner to advanced levels step by step. Each lesson builds on previous concepts, ensuring a smooth learning experience and long-term skill development.",
    content: (
      <div className="flex h-[260px] w-[380px] items-center justify-center rounded-3xl bg-gradient-to-br from-orange-500 to-yellow-500 shadow-2xl">
        {/* <h3 className="text-2xl font-bold text-white">
          Learning Path
        </h3> */}
      </div>
    ),
  },
  {
    title: "Performance & Practice",
    description:
      "Develop confidence through regular practice sessions, recitals, and live performances. Gain valuable stage experience while improving your technique, creativity, and ability to perform in front of an audience.",
    content: (
      <div className="flex h-[260px] w-[380px] items-center justify-center rounded-3xl bg-gradient-to-br from-emerald-500 to-teal-600 shadow-2xl">
        {/* <h3 className="text-2xl font-bold text-white">
          Performance
        </h3> */}
      </div>
    ),
  },
    {
    title: "Expert Music Instructors",
    description:
      "Learn from experienced musicians who provide personalized guidance and help you build a strong foundation in music. Our instructors focus on practical learning, technique improvement, and individual growth so that every student can progress with confidence and achieve their musical goals.",
    content: (
      <div className="flex h-[260px] w-[380px] items-center justify-center rounded-3xl bg-gradient-to-br from-cyan-500 to-emerald-500 shadow-2xl">
        {/* <h3 className="text-2xl font-bold text-white">
          Expert Instructors
        </h3> */}
      </div>
    ),
  },
    {
    title: "Live Interactive Classes",
    description:
      "Join engaging live sessions where you can interact directly with instructors, ask questions, and receive real-time feedback. These interactive classes help you learn faster, stay motivated, and improve your performance through consistent practice.",
    content: (
      <div className="flex h-[260px] w-[380px] items-center justify-center rounded-3xl bg-gradient-to-br from-purple-500 to-pink-500 shadow-2xl">
       
      </div>
    ),
  },
   {
    title: "Performance & Practice",
    description:
      "Develop confidence through regular practice sessions, recitals, and live performances. Gain valuable stage experience while improving your technique, creativity, and ability to perform in front of an audience.",
    content: (
      <div className="flex h-[260px] w-[380px] items-center justify-center rounded-3xl bg-gradient-to-br from-emerald-500 to-teal-600 shadow-2xl">
        <h3 className="text-2xl font-bold text-white">
          Performance
        </h3>
      </div>
    ),
  },
];

function WhyChooseUs() {
  return (
    <section className="w-full bg-slate-950 py-20">
      <div className="mx-auto max-w-7xl px-4">
        

        <StickyScroll content={musicSchoolContent} />
      </div>
    </section>
  );
}

export default WhyChooseUs;