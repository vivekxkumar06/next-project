"use client";

import {
  CardBody,
  CardContainer,
  CardItem,
} from "@/components/ui/3d-card";

const musicConcepts = [
  {
    title: "Scales",
    desc: "Learn how major and minor scales create the foundation of melodies.",
    icon: "🎼",
  },
  {
    title: "Chords",
    desc: "Understand triads, seventh chords, and harmonic progressions.",
    icon: "🎹",
  },
  {
    title: "Rhythm",
    desc: "Master beats, tempo, meter, and timing in music.",
    icon: "🥁",
  },
  {
    title: "Intervals",
    desc: "Discover the distance between notes and how they shape harmony.",
    icon: "🎵",
  },
  {
    title: "Circle of Fifths",
    desc: "Visualize key signatures and chord relationships.",
    icon: "⭕",
  },
  {
    title: "Ear Training",
    desc: "Train your ears to identify notes, intervals, and chords.",
    icon: "🎧",
  },
];

export default function Page() {
  return (
    <div className="min-h-screen bg-black text-white mt-15">
      {/* Hero */}
      <section className="py-24 px-6 text-center">
        <h1 className="text-6xl md:text-7xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">
          Music Theory Explorer
        </h1>

        <p className="max-w-2xl mx-auto mt-6 text-zinc-400 text-lg">
          Explore the building blocks of music through interactive
          concepts and immersive 3D cards.
        </p>
      </section>

      {/* Cards Grid */}
      <section className="max-w-7xl mx-auto px-6 pb-24">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {musicConcepts.map((item) => (
            <CardContainer key={item.title}>
              <CardBody
                className="
                relative group/card
                bg-zinc-900
                border border-white/10
                rounded-3xl
                p-8
                h-[350px]
                w-full
                hover:border-purple-500/50
                transition-all
                duration-500
              "
              >
                <CardItem
                  translateZ="80"
                  className="text-6xl mb-6"
                >
                  {item.icon}
                </CardItem>

                <CardItem
                  translateZ="60"
                  className="text-3xl font-bold text-white"
                >
                  {item.title}
                </CardItem>

                <CardItem
                  translateZ="40"
                  className="mt-4 text-zinc-400 leading-relaxed"
                >
                  {item.desc}
                </CardItem>

                <CardItem
                  translateZ="100"
                  className="mt-8 inline-block"
                >
                  <button
                    className="
                    px-5 py-3
                    rounded-xl
                    bg-purple-600
                    hover:bg-purple-500
                    transition
                    font-semibold
                  "
                  >
                    Explore →
                  </button>
                </CardItem>

                <div
                  className="
                  absolute inset-0 rounded-3xl
                  bg-gradient-to-br
                  from-purple-500/10
                  via-transparent
                  to-cyan-500/10
                  opacity-0
                  group-hover/card:opacity-100
                  transition-all duration-500
                "
                />
              </CardBody>
            </CardContainer>
          ))}
        </div>
      </section>
    </div>
  );
}