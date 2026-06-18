export interface ShipmentEvent {
  label: string
  location: string
  time: string
  done: boolean
}

export interface Shipment {
  id: string
  status: 'In Transit' | 'Out for Delivery' | 'Delivered' | 'At Depot' | 'Processing'
  origin: string
  destination: string
  currentLocation: string
  estimatedDelivery: string
  driver: string
  vehicle: string
  progress: number // 0 - 100
  service: string
  weightKg: number
  timeline: ShipmentEvent[]
}

export const shipments: Record<string, Shipment> = {
  PW1001: {
    id: 'PW1001',
    status: 'In Transit',
    origin: 'Melbourne, VIC',
    destination: 'Sydney, NSW',
    currentLocation: 'Albury, NSW',
    estimatedDelivery: 'Tomorrow, 11:30 AM',
    driver: 'Daniel Okafor',
    vehicle: 'Prime Mover · PW-487',
    progress: 62,
    service: 'Interstate Freight',
    weightKg: 1840,
    timeline: [
      { label: 'Booking confirmed', location: 'Melbourne, VIC', time: 'Mon 08:10', done: true },
      { label: 'Picked up', location: 'Truganina Depot, VIC', time: 'Mon 13:45', done: true },
      { label: 'In transit', location: 'Albury, NSW', time: 'Tue 06:20', done: true },
      { label: 'Out for delivery', location: 'Sydney, NSW', time: 'Pending', done: false },
      { label: 'Delivered', location: 'Sydney, NSW', time: 'Pending', done: false },
    ],
  },
  PW1002: {
    id: 'PW1002',
    status: 'Out for Delivery',
    origin: 'Brisbane, QLD',
    destination: 'Gold Coast, QLD',
    currentLocation: 'Beenleigh, QLD',
    estimatedDelivery: 'Today, 3:15 PM',
    driver: 'Sarah Whitfield',
    vehicle: 'Distribution Truck · PW-219',
    progress: 88,
    service: 'Express Freight',
    weightKg: 420,
    timeline: [
      { label: 'Booking confirmed', location: 'Brisbane, QLD', time: 'Wed 07:05', done: true },
      { label: 'Picked up', location: 'Rocklea Depot, QLD', time: 'Wed 09:30', done: true },
      { label: 'In transit', location: 'Beenleigh, QLD', time: 'Wed 12:10', done: true },
      { label: 'Out for delivery', location: 'Gold Coast, QLD', time: 'Wed 14:00', done: true },
      { label: 'Delivered', location: 'Gold Coast, QLD', time: 'Pending', done: false },
    ],
  },
  PW1003: {
    id: 'PW1003',
    status: 'Delivered',
    origin: 'Perth, WA',
    destination: 'Adelaide, SA',
    currentLocation: 'Adelaide, SA',
    estimatedDelivery: 'Delivered Mon, 4:50 PM',
    driver: 'Marcus Lim',
    vehicle: 'Semi Trailer · PW-051',
    progress: 100,
    service: 'Full Truck Load',
    weightKg: 12600,
    timeline: [
      { label: 'Booking confirmed', location: 'Perth, WA', time: 'Fri 06:00', done: true },
      { label: 'Picked up', location: 'Kewdale Depot, WA', time: 'Fri 11:20', done: true },
      { label: 'In transit', location: 'Nullarbor, SA', time: 'Sat 18:40', done: true },
      { label: 'Out for delivery', location: 'Adelaide, SA', time: 'Mon 13:15', done: true },
      { label: 'Delivered', location: 'Adelaide, SA', time: 'Mon 16:50', done: true },
    ],
  },
  PW1004: {
    id: 'PW1004',
    status: 'At Depot',
    origin: 'Sydney, NSW',
    destination: 'Canberra, ACT',
    currentLocation: 'Eastern Creek Depot, NSW',
    estimatedDelivery: 'Thu, 1:00 PM',
    driver: 'Awaiting assignment',
    vehicle: 'Refrigerated Vehicle · PW-340',
    progress: 25,
    service: 'Temperature Controlled',
    weightKg: 3100,
    timeline: [
      { label: 'Booking confirmed', location: 'Sydney, NSW', time: 'Wed 15:30', done: true },
      { label: 'Picked up', location: 'Sydney CBD, NSW', time: 'Wed 17:10', done: true },
      { label: 'At depot', location: 'Eastern Creek, NSW', time: 'Wed 19:25', done: true },
      { label: 'In transit', location: 'Canberra, ACT', time: 'Pending', done: false },
      { label: 'Delivered', location: 'Canberra, ACT', time: 'Pending', done: false },
    ],
  },
  PW1005: {
    id: 'PW1005',
    status: 'Processing',
    origin: 'Darwin, NT',
    destination: 'Alice Springs, NT',
    currentLocation: 'Darwin Depot, NT',
    estimatedDelivery: 'Fri, 5:30 PM',
    driver: 'Awaiting assignment',
    vehicle: 'Flatbed · PW-612',
    progress: 10,
    service: 'Less Than Truck Load',
    weightKg: 760,
    timeline: [
      { label: 'Booking confirmed', location: 'Darwin, NT', time: 'Thu 09:00', done: true },
      { label: 'Processing', location: 'Darwin Depot, NT', time: 'Thu 10:15', done: true },
      { label: 'Picked up', location: 'Darwin, NT', time: 'Pending', done: false },
      { label: 'In transit', location: 'Stuart Highway, NT', time: 'Pending', done: false },
      { label: 'Delivered', location: 'Alice Springs, NT', time: 'Pending', done: false },
    ],
  },
}

export const sampleTrackingIds = Object.keys(shipments)
