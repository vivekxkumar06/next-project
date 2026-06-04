export default function Page() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-black flex items-center justify-center px-4 py-20">

      {/* Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:50px_50px]" />

      {/* Glow Effects */}
      <div className="absolute top-0 left-1/4 h-96 w-96 rounded-full bg-cyan-500/20 blur-[120px]" />
      <div className="absolute bottom-0 right-1/4 h-96 w-96 rounded-full bg-purple-500/20 blur-[120px]" />

      <div className="relative z-10 w-full max-w-5xl">
        {/* Heading */}
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-300 text-sm mb-5">
            🎵 Music Academy
          </span>

          <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-white via-cyan-300 to-purple-400 bg-clip-text text-transparent mb-4">
            Contact Us
          </h1>

          <p className="text-gray-400 max-w-3xl mx-auto text-sm md:text-lg leading-relaxed">
            We're here to help with any questions about our courses,
            programs, or events. Reach out and let us know how we can
            assist you in your musical journey.
          </p>
        </div>

        {/* Form Card */}
        <div className="relative rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-8 md:p-10 shadow-[0_0_60px_rgba(34,211,238,0.15)]">

          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full bg-black/40 text-white px-6 py-4 rounded-xl border border-white/10 outline-none focus:border-cyan-400 transition-all"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="w-full bg-black/40 text-white px-6 py-4 rounded-xl border border-white/10 outline-none focus:border-cyan-400 transition-all"
            />
          </div>

          <input
            type="text"
            placeholder="Subject"
            className="w-full bg-black/40 text-white px-6 py-4 rounded-xl border border-white/10 outline-none focus:border-cyan-400 transition-all mb-6"
          />

          <textarea
            rows={8}
            placeholder="Write your message..."
            className="w-full bg-black/40 text-white px-6 py-5 rounded-xl border border-white/10 outline-none resize-none focus:border-cyan-400 transition-all"
          />

          <div className="flex justify-center mt-8">
            <button
              className="
                group
                relative
                overflow-hidden
                rounded-xl
                px-8
                py-4
                font-semibold
                text-white
                bg-gradient-to-r
                from-cyan-500
                to-blue-500
                transition-all
                duration-300
                hover:scale-105
                hover:shadow-[0_0_30px_rgba(34,211,238,0.6)]
              "
            >
              <span className="relative z-10">
                Send Message →
              </span>

              <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}