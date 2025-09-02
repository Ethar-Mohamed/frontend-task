export default function FeaturesSection() {
  return (
    <section className="container mx-auto px-4 py-20">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* الكارت الأول */}
        <div className="bg-[#0a0a0a] rounded-2xl border border-gray-800 p-6 hover:border-gray-600 transition">
          <div className="mb-6">
            <img
              src="/features/ai-work.png"
              alt="AI where you work"
              className="w-full rounded-xl"
            />
          </div>
          <h3 className="text-white text-lg font-medium mb-2">
            AI where you work
          </h3>
          <p className="text-gray-400 text-sm leading-relaxed">
            Deploy Scout Apps to Slack or Discord
          </p>
        </div>

        {/* الكارت الثاني */}
        <div className="bg-[#0a0a0a] rounded-2xl border border-gray-800 p-6 hover:border-gray-600 transition">
          <div className="mb-6">
            <img
              src="/features/customize-ai.png"
              alt="Customize your AI"
              className="w-full rounded-xl"
            />
          </div>
          <h3 className="text-white text-lg font-medium mb-2">
            Customize your AI
          </h3>
          <p className="text-gray-400 text-sm leading-relaxed">
            Build custom workflows and apps in minutes
          </p>
        </div>

        {/* الكارت الثالث */}
        <div className="bg-[#0a0a0a] rounded-2xl border border-gray-800 p-6 hover:border-gray-600 transition">
          <div className="mb-6">
            <img
              src="/features/access-data.png"
              alt="Access to the right data"
              className="w-full rounded-xl"
            />
          </div>
          <h3 className="text-white text-lg font-medium mb-2">
            Access to the right data
          </h3>
          <p className="text-gray-400 text-sm leading-relaxed">
            Control what your AI knows and what it forgets
          </p>
        </div>
      </div>
    </section>
  );
}
