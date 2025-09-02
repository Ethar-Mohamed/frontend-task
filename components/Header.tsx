// import { Button } from "@/components/ui/button"

// export default function Header() {
//   return (
//     <header className="border-b border-gray-800">
//       <div className="container mx-auto px-4 py-4 flex items-center justify-between">
//         <div className="flex items-center space-x-8">
//           <div className="flex items-center space-x-2">
//             <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center">
//               <div className="w-3 h-3 bg-black rounded-full"></div>
//             </div>
//             <span className="text-xl font-semibold">scout</span>
//           </div>
//           <nav className="hidden md:flex items-center space-x-6">
//             {["Features", "Pricing", "Docs", "Blog"].map((item) => (
//               <a key={item} href="#" className="text-gray-300 hover:text-white transition-colors">
//                 {item}
//               </a>
//             ))}
//           </nav>
//         </div>
//         <div className="flex items-center space-x-4">
//           <Button variant="ghost" className="text-gray-300 hover:text-white">Login</Button>
//           <Button className="bg-white text-black hover:bg-gray-200">Sign up</Button>
//         </div>
//       </div>
//     </header>
//   )
// }
"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="border-b border-gray-800">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo + Desktop Nav */}
        <div className="flex items-center space-x-8">
          <div className="flex items-center space-x-2">
            <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center">
              <div className="w-3 h-3 bg-black rounded-full"></div>
            </div>
            <span className="text-xl font-semibold">scout</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            {["Features", "Pricing", "Docs", "Blog"].map((item) => (
              <a
                key={item}
                href="#"
                className="text-gray-300 hover:text-white transition-colors"
              >
                {item}
              </a>
            ))}
          </nav>
        </div>

        {/* Desktop Buttons */}
        <div className="hidden md:flex items-center space-x-4">
          <Button variant="ghost" className="text-gray-300 hover:text-white">
            Login
          </Button>
          <Button className="bg-white text-black hover:bg-gray-200">
            Sign up
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-gray-300 hover:text-white focus:outline-none"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-gray-800 bg-black px-4 py-4 space-y-4">
          <nav className="flex flex-col space-y-4">
            {["Features", "Pricing", "Docs", "Blog"].map((item) => (
              <a
                key={item}
                href="#"
                className="text-gray-300 hover:text-white transition-colors"
              >
                {item}
              </a>
            ))}
          </nav>
          <div className="flex flex-col space-y-2 pt-4 border-t border-gray-700">
            <Button
              variant="ghost"
              className="text-gray-300 hover:text-white w-full justify-center"
            >
              Login
            </Button>
            <Button className="bg-white text-black hover:bg-gray-200 w-full">
              Sign up
            </Button>
          </div>
        </div>
      )}
    </header>
  )
}

