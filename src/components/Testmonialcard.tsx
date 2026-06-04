"use client";

// import { InfiniteMovingCards } from "./ui/infinite-moving-cards";
 import { InfiniteMovingCards } from "../components/ui/infinite-moving-cards"


const testimonials = [
  {
    quote:
      "It was the best of times, it was the worst of times. Every season of life brings unique challenges and opportunities. Growth often emerges from embracing both triumphs and setbacks.",
    name: "Charles Dickens",
    title: "A Tale of Two Cities",
  },
  {
    quote:
      "To be, or not to be, that is the question. Life is defined by the choices we make and the paths we choose. True wisdom comes from reflection, courage, and purposeful action.",
    name: "William Shakespeare",
    title: "Hamlet",
  },
  {
    quote:
      "All that we see or seem is but a dream within a dream. Perception shapes the way we understand the world around us. Imagination allows us to discover possibilities beyond reality.",
    name: "Edgar Allan Poe",
    title: "A Dream Within a Dream",
  },
  {
    quote:
      "It is a truth universally acknowledged that human nature remains timeless despite changing generations. Meaningful relationships are built on understanding and empathy.",
    name: "Jane Austen",
    title: "Pride and Prejudice",
  },
  {
    quote:
      "Call me Ishmael. Every great adventure begins with curiosity and a willingness to explore. The unknown often holds the most valuable lessons and discoveries.",
    name: "Herman Melville",
    title: "Moby-Dick",
  },
];

export default function Testmonialcard() {
  return (
    <section className="relative flex h-screen w-full items-center justify-center overflow-hidden bg-black-900">
      
      {/* Grid Background */}
      <div
        className="
          absolute inset-0
          bg-[linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px)]
          bg-[size:50px_50px]
        "
      />

      {/* Top Fade */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black-900" />

      {/* Center Glow */}
      <div className="absolute left-1/2 top-1/2 h-[2000px] w-[2000px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/5 blur-3xl" />

      {/* Radial Mask */}
      <div
        className="absolute inset-0"
         style={{
    background:
      "radial-gradient(circle at center, transparent 0%, rgba(0,0,0,0.2) 100%, rgba(0,0,0,0.9) 100%)",
  }}
/>

      {/* Content */}
      <div className="relative z-10 w-full">
        <div className="mb-12 text-center">
          <h2 className="text-4xl font-bold text-white md:text-6xl">
            Hear Our Harmony
          </h2>

          <p className="mt-4 text-gray-400">
            Voices of Success from Our Community
          </p>
        </div>

        <div className="flex justify-center overflow-hidden px-4">
          <div className="w-full max-w-7xl">
            <InfiniteMovingCards
              items={testimonials}
              direction="right"
              speed="slow"
            />
          </div>
        </div>
      </div>
    </section>
  );
}