export default function CompanyLogos() {
  return (
    <section className="container mx-auto px-4 mb-20">
      <div className="text-center">
        {/* Logos Grid Top */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-12 opacity-40">
          <div className="flex items-center justify-center h-24 sm:h-28 border border-gray-700" />
          <div className="flex items-center justify-center h-24 sm:h-28 border border-gray-700">
            <img
              src="/logos/statsig.png"
              alt="Statsig"
              className="max-w-[80%] max-h-[60%] filter grayscale"
            />
          </div>
          <div className="flex items-center justify-center h-24 sm:h-28 border border-gray-700">
            <img
              src="/logos/deno.png"
              alt="Deno"
              className="h-8 md:h-10 filter grayscale"
            />
          </div>
          <div className="flex items-center justify-center h-24 sm:h-28 border border-gray-700">
            <img
              src="/logos/modal.png"
              alt="Modal"
              className="h-8 md:h-10 filter grayscale"
            />
          </div>
          <div className="flex items-center justify-center h-24 sm:h-28 border border-gray-700">
            <img
              src="/logos/hyper.png"
              alt="Hyper"
              className="h-8 md:h-10 filter grayscale"
            />
          </div>
          <div className="flex items-center justify-center h-24 sm:h-28 border border-gray-700" />
        </div>

        {/* Title */}
        <h2 className="text-white text-2xl md:text-3xl font-medium mb-12 leading-relaxed">
          Used by teams at Statsig, Deno,
          <br />
          Dagster, Evidence and more.
        </h2>

        {/* Logos Grid Bottom */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 opacity-40">
          <div className="flex items-center justify-center h-24 sm:h-28 border border-gray-700" />
          <div className="flex items-center justify-center h-24 sm:h-28 border border-gray-700">
            <img
              src="/logos/evidence.png"
              alt="Evidence"
              className="h-8 md:h-10 filter grayscale"
            />
          </div>
          <div className="flex items-center justify-center h-24 sm:h-28 border border-gray-700">
            <img
              src="/logos/dagster.png"
              alt="Dagster"
              className="h-8 md:h-10 filter grayscale"
            />
          </div>
          <div className="flex items-center justify-center h-24 sm:h-28 border border-gray-700">
            <img
              src="/logos/casestatus.png"
              alt="Case Status"
              className="h-8 md:h-10 filter grayscale"
            />
          </div>
          <div className="flex items-center justify-center h-24 sm:h-28 border border-gray-700">
            <img
              src="/logos/digsouth.png"
              alt="DIG South"
              className="h-8 md:h-10 filter grayscale"
            />
          </div>
          <div className="flex items-center justify-center h-24 sm:h-28 border border-gray-700" />
        </div>
      </div>
    </section>
  )
}

