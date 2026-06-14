import AIChatCard from "./chat/AIChatCard";

function Hero() {
  return (
    <section className="relative w-full min-h-[calc(100dvh-4rem)] md:min-h-[calc(100dvh-5rem)] px-4 sm:px-6 md:px-10 lg:px-16 py-10 sm:py-14 lg:py-0">

      <div className="flex flex-col lg:flex-row lg:min-h-[calc(100dvh-5rem)] gap-10 md:gap-12 lg:gap-8">

        {/* LEFT SIDE — vertically centered on desktop */}
        <div className="w-full lg:w-1/2 text-left lg:flex lg:flex-col lg:justify-center">

          <p className="text-xs sm:text-sm tracking-wider text-gray-500 mb-4 sm:mb-6">
            <span className="text-blue-600 text-lg sm:text-xl inline-block align-middle mr-2 leading-none">•</span>
            AI ENGINEER • FULL STACK DEVELOPER
          </p>

          <h1 className="text-[2rem] sm:text-5xl md:text-6xl lg:text-[64px] xl:text-[72px] font-bold leading-[1.08] tracking-[-1px] lg:tracking-[-2px] mb-5 sm:mb-6 lg:mb-8 max-w-xl">
            I build AI Agents that solve real world problems.
          </h1>

          <p className="text-gray-600 text-base sm:text-lg lg:text-xl leading-relaxed mb-6 sm:mb-8 max-w-lg">
            I combine AI, backend systems and modern web technologies to build
            intelligent, scalable and production ready solutions.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-start items-stretch sm:items-center">

            <button
              type="button"
              onClick={() => {
                document
                  .getElementById("ai-chat-card")
                  ?.scrollIntoView({ behavior: "smooth", block: "center" });
                window.dispatchEvent(new Event("focus-ai-chat"));
              }}
              className="inline-flex items-center justify-center gap-2.5 w-full sm:w-auto bg-slate-900 text-white px-6 py-3.5 sm:py-4 rounded-xl text-sm sm:text-base"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                className="shrink-0"
              >
                <path d="M4 10v4" />
                <path d="M8 7v10" />
                <path d="M12 4v16" />
                <path d="M16 7v10" />
                <path d="M20 10v4" />
              </svg>
              Talk to My AI
            </button>

            <button className="w-full sm:w-auto border border-gray-300 px-6 py-3.5 sm:py-4 rounded-xl text-sm sm:text-base text-gray-800">
              View My Work
            </button>

          </div>

          {/* Scroll to explore */}
          <div className="mt-10 sm:mt-12 lg:mt-16 flex items-center gap-3 text-gray-400">
            <div className="w-9 h-9 rounded-full border border-gray-200 flex items-center justify-center bg-white/80">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </div>
            <span className="text-sm tracking-wide">Scroll to explore</span>
          </div>

        </div>

        {/* RIGHT SIDE — centered in column */}
        <div className="w-full lg:w-1/2 flex justify-center items-start lg:items-center lg:min-h-[calc(100dvh-5rem)]">
          <AIChatCard />
        </div>

      </div>

    </section>
  );
}

export default Hero;
