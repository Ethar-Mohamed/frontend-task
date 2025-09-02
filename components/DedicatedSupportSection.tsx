import { Plus, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function DedicatedSupportSection() {
  return (
    <section className="w-full bg-[#0b0b0e] text-white py-12 px-4 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-5xl">
        <div className="grid grid-cols-1 md:grid-cols-[1.2fr_1fr] gap-8">
          {/* Left Panel */}
          <div className="rounded-2xl bg-gradient-to-b from-[#121218] to-[#0a0a0d] border border-white/10 shadow p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <h2 className="text-2xl sm:text-[28px] font-semibold tracking-tight mb-4 text-center md:text-left">
                Dedicated Support
              </h2>
              <p className="text-white/70 leading-relaxed mb-8 max-w-xl text-center md:text-left mx-auto md:mx-0">
                We are here to help get you started with a dedicated support
                engineer who can assist with scoping your first models and
                getting them deployed.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-[15px]">
                <FeatureItem>Shared Slack Channel</FeatureItem>
                <FeatureItem>Dedicated Support Engineer</FeatureItem>
                <FeatureItem>Prompt Engineering Guidance</FeatureItem>
                <FeatureItem>Context Sourcing Guidance</FeatureItem>
              </div>
            </div>
          </div>

          {/* Right Panel */}
          <Card className="rounded-2xl bg-gradient-to-b from-[#121218] to-[#0a0a0d] border border-white/10 overflow-hidden flex flex-col justify-between">
            <CardContent className="p-0">
              <div className="p-6 sm:p-8 flex flex-col items-center text-center">
                <div className="flex items-center justify-center mb-6">
                  <span className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium bg-white/10 text-white border border-white/10">
                    <Plus className="h-3.5 w-3.5" />
                    ADD ON
                  </span>
                </div>

                <div className="space-y-1">
                  <div className="text-white text-4xl sm:text-5xl font-semibold tracking-tight">
                    $750
                  </div>
                  <div className="text-white/70">monthly</div>
                </div>

                <div className="mt-6 w-full">
                  <Button className="w-full h-11 text-black bg-white rounded-full text-[15px] font-medium shadow hover:shadow-lg transition">
                    Request Access
                  </Button>
                </div>

                <p className="mt-3 text-xs text-white/50">
                  No long term contract obligation.
                </p>
              </div>
              <div className="h-14 bg-gradient-to-b from-transparent via-white/5 to-transparent" />
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}

function FeatureItem({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2">
      <CheckCircle2 className="h-5 w-5 text-white/70" />
      <span className="text-white/80">{children}</span>
    </div>
  );
}
