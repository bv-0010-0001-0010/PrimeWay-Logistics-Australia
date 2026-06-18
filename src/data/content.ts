import type { LucideIcon } from 'lucide-react'
import {
  Truck, Route, Zap, Warehouse, Network, Workflow, MapPin, Container,
  PackageOpen, Snowflake, ShieldCheck, Clock, Users, Headphones, Globe,
  Gauge, Boxes, Wrench,
} from 'lucide-react'

export interface ServiceItem {
  icon: LucideIcon
  title: string
  description: string
}

export const services: ServiceItem[] = [
  { icon: Route, title: 'Interstate Freight', description: 'Linehaul connections between every Australian capital with guaranteed transit windows.' },
  { icon: Truck, title: 'Road Transport', description: 'Reliable metro and regional road freight backed by a modern, GPS-tracked fleet.' },
  { icon: Zap, title: 'Express Freight', description: 'Time-critical priority freight with same-day and overnight delivery options.' },
  { icon: Warehouse, title: 'Warehousing', description: 'Secure 3PL storage, pick-and-pack and inventory management across key hubs.' },
  { icon: Network, title: 'Distribution', description: 'Last-mile distribution networks that reach metro, regional and remote sites.' },
  { icon: Workflow, title: 'Supply Chain Solutions', description: 'End-to-end supply chain design, freight forwarding and demand planning.' },
  { icon: MapPin, title: 'GPS Tracking', description: 'Live shipment visibility with milestone alerts and proof of delivery.' },
  { icon: Container, title: 'Full Truck Load', description: 'Dedicated FTL capacity for high-volume and palletised consignments.' },
  { icon: PackageOpen, title: 'Less Than Truck Load', description: 'Cost-effective LTL consolidation for smaller shipments without the wait.' },
  { icon: Snowflake, title: 'Temperature Controlled', description: 'Refrigerated and chilled transport that protects perishable and pharma cargo.' },
]

export interface WhyItem {
  icon: LucideIcon
  title: string
  text: string
}

export const whyChooseUs: WhyItem[] = [
  { icon: MapPin, title: 'Real-Time Tracking', text: 'Follow every consignment from pickup to proof of delivery.' },
  { icon: Truck, title: 'Modern Fleet', text: 'Euro 6 prime movers and trailers averaging under three years old.' },
  { icon: Users, title: 'Experienced Drivers', text: 'Licensed, fatigue-managed and safety-accredited professionals.' },
  { icon: Headphones, title: '24/7 Support', text: 'A dedicated Australian operations desk, day or night.' },
  { icon: ShieldCheck, title: 'Secure Transport', text: 'Sealed, monitored loads with full cargo insurance.' },
  { icon: Globe, title: 'Australia-Wide Network', text: 'Depots and partners covering every state and territory.' },
  { icon: Gauge, title: 'Fast Delivery', text: 'Optimised linehaul routes and 98% on-time performance.' },
  { icon: Clock, title: 'Reliable Service', text: 'Consistent, accountable delivery you can plan around.' },
]

export interface FleetItem {
  name: string
  capacity: string
  description: string
  image: string
}

export const fleet: FleetItem[] = [
  {
    name: 'Prime Movers',
    capacity: 'Up to 26t GCM',
    description: 'High-horsepower Euro 6 prime movers built for long-haul interstate linehaul.',
    image: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=900&q=70',
  },
  {
    name: 'Semi Trailers',
    capacity: '34 pallets',
    description: 'Curtain-sided and tautliner semi trailers for versatile palletised freight.',
    image: 'https://images.unsplash.com/photo-1586191582151-f73872dfd183?auto=format&fit=crop&w=900&q=70',
  },
  {
    name: 'Flatbeds',
    capacity: '24t payload',
    description: 'Heavy-duty flatbeds for oversized, construction and machinery loads.',
    image: 'https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=900&q=70',
  },
  {
    name: 'Distribution Trucks',
    capacity: '8–12 pallets',
    description: 'Agile rigid trucks for metro distribution and tight last-mile access.',
    image: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=900&q=70',
  },
  {
    name: 'Refrigerated Vehicles',
    capacity: '-25°C to +4°C',
    description: 'Multi-zone reefers keeping perishable and pharmaceutical cargo in spec.',
    image: 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&w=900&q=70',
  },
]

export interface IndustryItem {
  icon: LucideIcon
  title: string
  text: string
}

export const industries: IndustryItem[] = [
  { icon: Boxes, title: 'Retail', text: 'Replenishment and store distribution that keeps shelves stocked.' },
  { icon: Wrench, title: 'Manufacturing', text: 'Inbound components and outbound finished goods, on schedule.' },
  { icon: ShieldCheck, title: 'Healthcare', text: 'Compliant, temperature-assured transport for medical supplies.' },
  { icon: Container, title: 'Construction', text: 'Heavy materials, equipment and site deliveries nationwide.' },
  { icon: Globe, title: 'Agriculture', text: 'Farm-to-market freight for produce, grain and livestock feed.' },
  { icon: Gauge, title: 'Mining', text: 'Project freight and consumables for remote resource sites.' },
  { icon: PackageOpen, title: 'Ecommerce', text: 'Scalable fulfilment and fast parcel distribution for online retail.' },
  { icon: Network, title: 'Logistics Partners', text: 'Carrier capacity and overflow support for 3PL partners.' },
]

export interface Testimonial {
  quote: string
  name: string
  role: string
  company: string
  rating: number
}

export const testimonials: Testimonial[] = [
  {
    quote: 'PrimeWay rebuilt our interstate lanes and lifted on-time delivery to 98%. Their operations desk feels like part of our own team.',
    name: 'Helena Vasquez', role: 'Head of Supply Chain', company: 'Northbridge Retail Group', rating: 5,
  },
  {
    quote: 'We moved temperature-sensitive pharma freight nationally without a single excursion. The visibility we get is best in class.',
    name: 'Tom Bradshaw', role: 'Logistics Director', company: 'Meridian Health', rating: 5,
  },
  {
    quote: 'From a single dedicated truck to a full distribution network, PrimeWay scaled with us. Reliable, transparent and genuinely easy to deal with.',
    name: 'Priya Nandakumar', role: 'COO', company: 'Atlas Ecommerce', rating: 5,
  },
  {
    quote: 'Heavy machinery to remote mine sites is never simple. PrimeWay plans it, tracks it and delivers it — every time.',
    name: 'Daniel Cooper', role: 'Site Operations Manager', company: 'Pilbara Resources', rating: 5,
  },
]

export const partners = [
  'Northbridge', 'Meridian', 'Atlas', 'Pilbara', 'Coastline', 'Vertex', 'Harbourview', 'Summit',
]

export interface JobItem {
  title: string
  department: string
  location: string
  type: string
  summary: string
}

export const jobs: JobItem[] = [
  { title: 'Heavy Vehicle Driver (HC/MC)', department: 'Drivers', location: 'Melbourne, VIC', type: 'Full-time', summary: 'Interstate linehaul driving with structured rosters and modern equipment.' },
  { title: 'Local Distribution Driver', department: 'Drivers', location: 'Brisbane, QLD', type: 'Full-time', summary: 'Metro and regional distribution runs with a rigid distribution truck.' },
  { title: 'Operations Coordinator', department: 'Operations', location: 'Sydney, NSW', type: 'Full-time', summary: 'Plan loads, manage exceptions and keep the network moving.' },
  { title: 'Warehouse Team Member', department: 'Warehouse', location: 'Truganina, VIC', type: 'Full-time', summary: 'Pick, pack and dispatch in a fast-paced 3PL environment.' },
  { title: 'Logistics Coordinator', department: 'Operations', location: 'Perth, WA', type: 'Full-time', summary: 'Coordinate freight forwarding and customer bookings end to end.' },
  { title: 'Fleet Maintenance Technician', department: 'Operations', location: 'Adelaide, SA', type: 'Full-time', summary: 'Keep our modern fleet safe, compliant and on the road.' },
]

export interface FaqItem {
  q: string
  a: string
}

export const faqs: FaqItem[] = [
  { q: 'Which areas of Australia do you service?', a: 'We operate nationwide — every state and territory — through company depots and a vetted partner network, including metro, regional and remote routes.' },
  { q: 'How do I track my shipment?', a: 'Use your PrimeWay tracking ID (e.g. PW1001) on our Tracking page for live status, current location, driver and estimated delivery.' },
  { q: 'Do you handle temperature-controlled freight?', a: 'Yes. Our multi-zone refrigerated vehicles carry chilled, frozen and pharmaceutical cargo with full cold-chain monitoring.' },
  { q: 'Can you manage both FTL and LTL shipments?', a: 'Absolutely. We offer dedicated Full Truck Load capacity as well as cost-effective Less Than Truck Load consolidation.' },
  { q: 'How quickly can I get a quote?', a: 'Submit the Get Quote form with your pickup, delivery and cargo details and our team responds within one business hour.' },
  { q: 'Is my cargo insured?', a: 'All freight moves under carrier cargo insurance, with additional cover available for high-value consignments on request.' },
]

export interface BlogPost {
  title: string
  category: string
  date: string
  excerpt: string
  image: string
}

export const blogPosts: BlogPost[] = [
  {
    title: 'Cutting interstate transit times with smarter linehaul planning',
    category: 'Operations',
    date: 'May 2026',
    excerpt: 'How route optimisation and depot consolidation are shaving hours off east-coast freight lanes.',
    image: 'https://images.unsplash.com/photo-1591768793355-74d04bb6608f?auto=format&fit=crop&w=800&q=70',
  },
  {
    title: 'Cold chain done right: protecting pharma freight in Australian heat',
    category: 'Compliance',
    date: 'Apr 2026',
    excerpt: 'The monitoring, equipment and processes that keep temperature-sensitive cargo in spec.',
    image: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=800&q=70',
  },
  {
    title: 'Building a resilient supply chain for peak season',
    category: 'Strategy',
    date: 'Mar 2026',
    excerpt: 'Capacity planning, surge partners and visibility tools that keep ecommerce moving.',
    image: 'https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=800&q=70',
  },
]

export interface CaseStudy {
  client: string
  industry: string
  result: string
  detail: string
}

export const caseStudies: CaseStudy[] = [
  { client: 'Northbridge Retail Group', industry: 'Retail', result: '98% on-time', detail: 'Redesigned interstate lanes serving 240 stores nationwide.' },
  { client: 'Meridian Health', industry: 'Healthcare', result: '0 cold-chain breaches', detail: 'National temperature-controlled distribution across 12 months.' },
  { client: 'Atlas Ecommerce', industry: 'Ecommerce', result: '3.5× volume scaled', detail: 'Flexible fulfilment and last-mile through two peak seasons.' },
]
