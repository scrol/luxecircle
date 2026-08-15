import type { IconTone } from "@/components/luxecircle/ornaments"
import { toneAt } from "@/components/luxecircle/ornaments"
import type { LucideIcon } from "lucide-react"
import {
  Bath,
  Building2,
  Calendar,
  Compass,
  DoorOpen,
  Dumbbell,
  Eye,
  Flower2,
  Globe2,
  IndianRupee,
  Landmark,
  Laptop,
  LayoutGrid,
  MapPin,
  Navigation,
  Shield,
  Sparkles,
  Sun,
  Trees,
  Trophy,
  TrendingUp,
  UtensilsCrossed,
  Waves,
  Zap,
} from "lucide-react"

export function amenityVisual(name: string, index = 0): { icon: LucideIcon; tone: IconTone } {
  const n = name.toLowerCase()
  if (/pool|swim/.test(n)) return { icon: Waves, tone: "sky" }
  if (/sunset|deck/.test(n)) return { icon: Sun, tone: "amber" }
  if (/garden|landscape|green|tree/.test(n)) return { icon: Trees, tone: "emerald" }
  if (/gym|fitness|workout/.test(n)) return { icon: Dumbbell, tone: "rose" }
  if (/pickle|tennis|court|sport/.test(n)) return { icon: Trophy, tone: "teal" }
  if (/spa|wellness|massage/.test(n)) return { icon: Flower2, tone: "violet" }
  if (/restaurant|dining|f&b|food|cafe/.test(n)) return { icon: UtensilsCrossed, tone: "amber" }
  if (/club/.test(n)) return { icon: Building2, tone: "indigo" }
  if (/security|guard|24\/7/.test(n)) return { icon: Shield, tone: "slate" }
  if (/\bviews?\b|vista|view zone/.test(n)) return { icon: Eye, tone: "cyan" }
  if (/\briver/.test(n)) return { icon: Waves, tone: "sky" }
  if (/arrival|lobby|entrance/.test(n)) return { icon: DoorOpen, tone: "brass" }
  if (/bath|tub/.test(n)) return { icon: Bath, tone: "sky" }
  if (/layout|format/.test(n)) return { icon: LayoutGrid, tone: "indigo" }
  if (/co-?work|lounge|workspace/.test(n)) return { icon: Laptop, tone: "violet" }
  if (/\bev\b|charg|electric/.test(n)) return { icon: Zap, tone: "emerald" }
  if (/₹|sq ?ft|pricing|price/.test(n)) return { icon: IndianRupee, tone: "amber" }
  if (/month|possession|completion|timeline|deliver/.test(n)) return { icon: Calendar, tone: "cyan" }
  return { icon: Sparkles, tone: toneAt(index) }
}

export function locationVisual(text: string, index = 0): { icon: LucideIcon; tone: IconTone } {
  const n = text.toLowerCase()
  if (/infra|connect|airport|upgrade/.test(n)) return { icon: Navigation, tone: "amber" }
  if (/\bgrowth\b|hotspot|micro-market/.test(n)) return { icon: TrendingUp, tone: "emerald" }
  if (/river|waterfront|scarcity/.test(n)) return { icon: Waves, tone: "sky" }
  if (/proximity|nearby|assagao|vagator|morjim|km\b/.test(n)) return { icon: MapPin, tone: "indigo" }
  if (/nomad|rental|stay|tourism/.test(n)) return { icon: Laptop, tone: "violet" }
  const icons = [Compass, Globe2, Landmark, MapPin, TrendingUp] as const
  return { icon: icons[index % icons.length], tone: toneAt(index) }
}

export function featureVisual(text: string, index = 0): { icon: LucideIcon; tone: IconTone } {
  const amenity = amenityVisual(text, index)
  if (amenity.icon !== Sparkles) return amenity
  const location = locationVisual(text, index)
  if (location.icon !== Compass && location.icon !== Globe2 && location.icon !== Landmark) return location
  return amenity
}
