import { Button } from "@/components/ui/button"

export default function Hero() {
  return (
    <section className="relative container mx-auto px-4 py-20 text-center overflow-hidden">
      {/* Top blurred gradient */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 -top-40 transform-gpu overflow-hidden blur-[180px] z-0 sm:-top-80"
      >
        <div
          style={{
            clipPath:
              "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
          }}
          className="relative left-1/2 aspect-[1155/678] w-[65rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#00ff99] via-[#9089fc] to-[#ff80b5] opacity-70"
        />
      </div>

      <h1 className="relative z-10 text-5xl md:text-6xl font-bold mb-6 text-balance">
        AI for teams building <br /> what's next.
      </h1>
      <p className="relative z-10 text-xl text-gray-400 mb-8 max-w-2xl mx-auto text-balance">
        Scout gives you the tools to build custom agents and workflows to move fast.
      </p>
      <Button className="relative z-10 bg-white text-black hover:bg-gray-200 text-lg px-8 py-3">
        Get Started
      </Button>
    </section>
  )
}

