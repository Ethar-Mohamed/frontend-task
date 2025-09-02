import { Slack, Linkedin, X } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0b0b0e] text-white py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo + Status */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <span className="text-lg font-semibold tracking-tight">* scout</span>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full bg-[#0f1510] px-3 py-1 border border-green-500/20">
              <span className="w-2.5 h-2.5 bg-green-500 rounded-full shadow-[0_0_12px_rgba(0,255,0,0.6)]" />
              <span className="text-[12px] tracking-wide font-medium text-white">
                ALL SYSTEMS OPERATIONAL
              </span>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="uppercase text-sm font-medium tracking-wide text-white/70 mb-4">
              Links
            </h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-white/90">Features</a></li>
              <li><a href="#" className="hover:text-white/90">Pricing</a></li>
              <li><a href="#" className="hover:text-white/90">Docs</a></li>
              <li><a href="#" className="hover:text-white/90">Blog</a></li>
            </ul>
          </div>

          <div>
            <h4 className="uppercase text-sm font-medium tracking-wide text-white/70 mb-4">
              Solutions
            </h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-white/90">Slack Bot</a></li>
              <li><a href="#" className="hover:text-white/90">Discord Bot</a></li>
              <li><a href="#" className="hover:text-white/90">Command</a></li>
              <li><a href="#" className="hover:text-white/90">Onsite Chat</a></li>
            </ul>
          </div>

          <div>
            <h4 className="uppercase text-sm font-medium tracking-wide text-white/70 mb-4">
              Legal
            </h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-white/90">Terms of Service</a></li>
              <li><a href="#" className="hover:text-white/90">Privacy Policy</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-white/60">
          <p>Copyright © 2024 Scout. All rights reserved.</p>

          <div className="flex items-center gap-2">
            <a
              href="#"
              className="w-10 h-10 flex items-center justify-center border border-white/10 hover:bg-white/10 rounded"
            >
              <Slack className="h-5 w-5" />
            </a>
            <a
              href="#"
              className="w-10 h-10 flex items-center justify-center border border-white/10 hover:bg-white/10 rounded"
            >
              <X className="h-5 w-5" />
            </a>
            <a
              href="#"
              className="w-10 h-10 flex items-center justify-center border border-white/10 hover:bg-white/10 rounded"
            >
              <Linkedin className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
