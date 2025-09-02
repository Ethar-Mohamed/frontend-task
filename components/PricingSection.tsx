  
import DedicatedSupportSection from "../components/DedicatedSupportSection"
export default function PricingSection() {
  return (
    <section className="relative bg-[#0a0a0a] text-white py-20 overflow-hidden">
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
          className="relative left-1/2 aspect-[1155/678] w-[65rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#00ff99] via-[#9089fc] to-[#ff80b5] opacity-40"
        />
      </div>

      {/* Bottom blurred gradient */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 transform-gpu overflow-hidden blur-[180px] z-0"
      >
        <div
          style={{
            clipPath:
              "polygon(63.8% 29.6%, 80.2% 64.3%, 97.5% 76.1%, 92.5% 95.8%, 75% 100%, 55.2% 92.3%, 33.9% 99.2%, 13.2% 84.4%, 5% 58.6%, 17.5% 34.5%, 37.9% 18.6%, 63.8% 29.6%)",
          }}
          className="relative left-1/2 aspect-[1155/678] w-[65rem] -translate-x-1/2 rotate-[15deg] bg-gradient-to-tr from-[#ff80b5] via-[#9089fc] to-[#00ff99] opacity-30"
        />
      </div>

      <div className="relative z-10 text-center mb-16">
        <h2 className="text-3xl font-semibold mb-4">A plan for every need.</h2>
        <p className="text-gray-400">
          Whether you are just starting or require massive scale, we have a solution.
        </p>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 px-6">
        {/* Hobby Plan */}
        <div className="bg-gradient-to-b from-[#0f1b12] to-[#0a0a0a] rounded-2xl border border-gray-800 p-8 shadow-lg relative">
          <div className="flex items-center gap-2 mb-6">
            <span className="w-3 h-3 bg-green-400 rounded-full"></span>
            <span className="text-sm font-semibold text-green-400">HOBBY</span>
          </div>
          <h3 className="text-4xl font-bold mb-2">$0</h3>
          <p className="text-gray-400 mb-6">
            Great for personal use or a first step to explore the Scout platform.
          </p>
          <button className="w-full bg-gray-800 hover:bg-gray-700 text-white py-3 rounded-full font-medium mb-8">
            Sign Up
          </button>
          <ul className="space-y-3 text-gray-300 text-sm">
            <li>✓ 100 Interactions (GPT-3.5 Only)</li>
            <li>✓ Deploy 1 App</li>
            <li>✓ Connect 1 Collection</li>
            <li>✓ 10GB of Storage</li>
            <li>✓ Community Support (Discord)</li>
          </ul>
        </div>

        {/* Pro Plan */}
        <div className="bg-gradient-to-b from-[#1c1533] to-[#0a0a0a] rounded-2xl border border-purple-600 p-8 shadow-2xl relative ring-2 ring-purple-500">
          <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
            <span className="bg-purple-600 text-xs px-4 py-1 rounded-full font-semibold">
              MOST POPULAR
            </span>
          </div>
          <div className="flex items-center gap-2 mb-6">
            <span className="w-3 h-3 bg-purple-400 rounded-full"></span>
            <span className="text-sm font-semibold text-purple-400">PRO</span>
          </div>
          <h3 className="text-4xl font-bold mb-2">$50</h3>
          <p className="text-gray-400 mb-6">
            Perfect for building and scaling models with limited context.
          </p>
          <button className="w-full bg-white text-black py-3 rounded-full font-medium mb-8 hover:bg-gray-200">
            Sign Up
          </button>
          <ul className="space-y-3 text-gray-300 text-sm">
            <li>✓ Unlimited Interactions</li>
            <li>✓ $0.09 per Interaction</li>
            <li>✓ Deploy 10 Apps</li>
            <li>✓ Connect 10 Collections</li>
            <li>✓ 1TB of Storage</li>
            <li>✓ Community & Email Support</li>
          </ul>
        </div>

        {/* Enterprise Plan */}
        <div className="bg-gradient-to-b from-[#0f1b1f] to-[#0a0a0a] rounded-2xl border border-gray-800 p-8 shadow-lg relative">
          <div className="flex items-center gap-2 mb-6">
            <span className="w-3 h-3 bg-blue-400 rounded-full"></span>
            <span className="text-sm font-semibold text-blue-400">ENTERPRISE</span>
          </div>
          <h3 className="text-4xl font-bold mb-2">Custom</h3>
          <p className="text-gray-400 mb-6">
            For large scale models with large and ever-changing context.
          </p>
          <button className="w-full bg-gray-800 hover:bg-gray-700 text-white py-3 rounded-full font-medium mb-8">
            Request Access
          </button>
          <ul className="space-y-3 text-gray-300 text-sm">
            <li>✓ Unlimited Interactions</li>
            <li>✓ Custom Interaction Pricing</li>
            <li>✓ Unlimited Apps</li>
            <li>✓ Unlimited Collections</li>
            <li>✓ Unlimited Storage</li>
            <li>✓ Dedicated Support</li>
          </ul>
        </div>
      </div>
      <DedicatedSupportSection/>
    </section>
  );
}
