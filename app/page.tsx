import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Check, Star, Shield, Users, Target, Code, BarChart3 } from "lucide-react"
import DedicatedSupportSection from "../components/DedicatedSupportSection"
import Footer from "../components/Footer"
import TestimonialSection from "../components/TestimonialSection"
import Header from "../components/Header"
import Hero from "../components/Hero"
import DashboardPreview from "../components/DashboardPreview"
import CompanyLogos from "../components/CompanyLogos"
import PricingSection from "../components/PricingSection"
import FeaturesSection from "../components/FeaturesSection"
export default function ScoutLandingPage() {
    return (
    <div className="min-h-screen bg-black text-white">
      <Header />
      <main className="container border-l border-r opacity-100 border-white/30  mx-auto px-4">
        <Hero />
        <DashboardPreview /> 
       <CompanyLogos />
        <FeaturesSection />
        <TestimonialSection /> 
        <PricingSection />  
        {/* <DedicatedSupportSection /> */}
      </main>
      <Footer />
    </div>
  )
}


