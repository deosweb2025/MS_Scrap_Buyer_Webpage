import hero1 from '../assets/images/hero-1.jpg';
import hero2 from '../assets/images/hero-2.jpg';
import hero3 from '../assets/images/hero-3.jpg';
import aboutDepot from '../assets/images/about-depot.jpg';

import pic1 from '../assets/images/pic1 (1).jpeg';
import pic2 from '../assets/images/pic1 (2).jpeg';
import pic3 from '../assets/images/pic1 (3).jpeg';
import pic4 from '../assets/images/pic1 (4).jpeg';
import pic5 from '../assets/images/pic1 (5).jpeg';
import pic6 from '../assets/images/pic1 (6).jpeg';
import pic7 from '../assets/images/pic1 (7).jpeg';
import pic8 from '../assets/images/pic1 (8).jpeg';
import pic9 from '../assets/images/pic1 (9).jpeg';

import video1 from '../assets/videos/videos1 (1).mp4';
import video2 from '../assets/videos/videos1 (2).mp4';

export const siteData = {
  businessName: 'M S Scrap Buyer',
  tagline: 'Industrial, Office, IT & Metal Scrap Merchant in Kolkata',
  phone: '8240040637',
  phoneHref: 'tel:+918240040637',
  whatsappHref: 'https://wa.me/918240040637',
  email: 'Mdmanaur09@gmail.com',
  emailHref: 'mailto:Mdmanaur09@gmail.com',
  address: '37, Mcleod St, Park Street, Kolkata, West Bengal 700017',
  shortAddress: '37, Mcleod St, Park Street, Kolkata 700017',
  mapUrl: 'https://maps.google.com/maps?q=22.550584%2C88.3591492&z=17&hl=en',
  mapEmbedUrl: 'https://maps.google.com/maps?q=22.550584,88.3591492&z=16&output=embed',

  hoursSummary: 'Monday – Sunday: 7:00 AM – 11:30 PM',
  businessHours: [
    { day: 'Monday', time: '7:00 AM – 11:30 PM' },
    { day: 'Tuesday', time: '7:00 AM – 11:30 PM' },
    { day: 'Wednesday', time: '7:00 AM – 11:30 PM' },
    { day: 'Thursday', time: '7:00 AM – 11:30 PM' },
    { day: 'Friday', time: '7:00 AM – 11:30 PM' },
    { day: 'Saturday', time: '7:00 AM – 11:30 PM' },
    { day: 'Sunday', time: '7:00 AM – 11:30 PM' },
  ],

  // Exact 5 sections requested in the Navbar
  navLinks: [
    { label: 'Home', href: '#home', id: 'home' },
    { label: 'About', href: '#about', id: 'about' },
    { label: 'Services', href: '#services', id: 'services' },
    { label: 'Gallery', href: '#gallery', id: 'gallery' },
    { label: 'Contact', href: '#contact', id: 'contact' },
  ],

  // 3 AI-generated hero images cycling every 3 seconds
  heroSlides: [
    {
      id: 1,
      image: hero1,
      alt: 'Sorted industrial steel, iron beams, and copper coils at M S Scrap Buyer facility',
      badge: 'Industrial & Iron Scrap',
    },
    {
      id: 2,
      image: hero2,
      alt: 'Decommissioned corporate office IT systems, computers, and AC units ready for recycling',
      badge: 'Office, Computer & AC Scrap',
    },
    {
      id: 3,
      image: hero3,
      alt: 'Commercial scrap pickup truck and heavy-duty digital weighing scale in Kolkata',
      badge: 'Doorstep Pickup Across Kolkata',
    },
  ],

  hero: {
    eyebrow: 'Park Street, Kolkata • Open Daily 7 AM – 11:30 PM',
    title: 'Reliable Scrap & Metal',
    highlight: 'Buyers in Kolkata',
    description:
      'We buy office, IT, AC, battery, and metal scrap with fair prices, transparent weighing, and fast pickup across Kolkata.',
    primaryCta: 'Call 8240040637',
    secondaryCta: 'Explore Services',
  },

  about: {
    eyebrow: 'About M S Scrap Buyer',
    title: 'Direct, Transparent Scrap Clearance for Homes, Offices & Industries',
    description:
      'Based at 37, Mcleod St, Park Street, Kolkata, M S Scrap Buyer is a dedicated scrap merchant and kabadiwala serving commercial offices, factories, retail spaces, and residential clients across the city.',
    secondaryDescription:
      'Whether you are clearing out old office workstations, decommissioned AC units, dead batteries, computer hardware, or heavy industrial iron scrap, our team handles dismantling, accurate weighing, and responsible loading every day from 7:00 AM to 11:30 PM.',
    image: aboutDepot,
    imageAlt: 'M S Scrap Buyer organized scrap sorting depot with calibrated digital platform scale in Kolkata',
    highlights: [
      'Open 7 Days a Week (7:00 AM – 11:30 PM)',
      'Park Street Base with Citywide Kolkata Pickup',
      'Transparent Weighing & Competitive Market Rates',
      'Office, IT, AC, Battery & Heavy Iron Clearance',
    ],
  },

  services: [
    {
      id: 'office-scrap',
      title: 'Office Scrap Buyer',
      shortTag: 'Commercial Clearance',
      icon: 'Building2',
      description:
        'Complete office dismantling and scrap buying including workstations, chairs, partitions, metal cabinets, wiring, and renovation scrap.',
    },
    {
      id: 'computer-scrap',
      title: 'Computer Scrap Buyer',
      shortTag: 'IT & E-Waste',
      icon: 'Cpu',
      description:
        'Responsible purchasing of old desktop CPUs, monitors, laptops, servers, UPS systems, networking racks, and bulk IT hardware.',
    },
    {
      id: 'battery-scrap',
      title: 'Battery Scrap Buyer',
      shortTag: 'Power & Inverter',
      icon: 'BatteryCharging',
      description:
        'Fair-value buying of used inverter batteries, automotive batteries, SMF/UPS batteries, and industrial power backup units.',
    },
    {
      id: 'industrial-scrap',
      title: 'Industrial Scrap Buyer',
      shortTag: 'Factory & Plant',
      icon: 'Factory',
      description:
        'Bulk procurement of factory machinery scrap, heavy metal offcuts, motors, transformers, pipes, and workshop surplus.',
    },
    {
      id: 'iron-scrap',
      title: 'Iron Scrap Buyer',
      shortTag: 'Ferrous Metals',
      icon: 'Hammer',
      description:
        'Buying all grades of cast iron, MS scrap, structural steel beams, TMT rods, iron sheets, and construction site metal waste.',
    },
    {
      id: 'ac-scrap',
      title: 'AC Scrap Buyer',
      shortTag: 'HVAC & Cooling',
      icon: 'Wind',
      description:
        'Top rates for split ACs, window ACs, commercial ductable units, chillers, copper coils, and non-working compressors.',
    },
    {
      id: 'best-iron-scrap',
      title: 'Best Iron Scrap Buyer',
      shortTag: 'Bulk Ferrous',
      icon: 'Layers',
      description:
        'Dedicated weighing and pickup fleet for large-volume iron and steel scrap lots from warehouses, builders, and workshops.',
    },
    {
      id: 'scrap-near-me',
      title: 'Scrap Buyer Near Me',
      shortTag: 'Park Street & Nearby',
      icon: 'MapPin',
      description:
        'Fast local response from our Park Street hub at 37, Mcleod St to nearby central, south, and north Kolkata neighborhoods.',
    },
    {
      id: 'best-scrap-buyer',
      title: 'Best Scrap Buyer',
      shortTag: 'All-In-One Buyer',
      icon: 'Award',
      description:
        'One-stop scrap buying service for mixed commercial, residential, electrical, and metal scrap with clear pricing and zero hassle.',
    },
    {
      id: 'kabadiwala-merchant',
      title: 'Kabadiwala & Scrap Merchant',
      shortTag: 'Doorstep Merchant',
      icon: 'Truck',
      description:
        'Dependable doorstep kabadiwala and wholesale scrap merchant available daily from 7 AM to 11:30 PM for small or bulk loads.',
    },
    {
      id: 'copper-brass-scrap',
      title: 'Copper & Brass Scrap Buyer',
      shortTag: 'Non-Ferrous Metals',
      icon: 'Cable',
      description:
        'We buy copper wire, pipes, coils, brass fittings, and other non-ferrous metal scrap with clear weighing and fair market rates.',
    },
    {
      id: 'aluminium-scrap',
      title: 'Aluminium Scrap Buyer',
      shortTag: 'Non-Ferrous Metals',
      icon: 'Recycle',
      description:
        'Sell aluminium sheets, sections, frames, utensils, and industrial offcuts with convenient pickup for household or bulk quantities.',
    },
  ],

  processSteps: [
    {
      step: '01',
      title: 'Call or WhatsApp',
      description: 'Reach us on 8240040637 or send photos of your scrap on WhatsApp for a quick initial estimate.',
    },
    {
      step: '02',
      title: 'On-Site Inspection',
      description: 'Our team visits your office, factory, or residence anywhere in Kolkata at your preferred time slot.',
    },
    {
      step: '03',
      title: 'Digital Weighing',
      description: 'Every kilogram is weighed transparently in front of you using calibrated scales with clear rate breakdown.',
    },
    {
      step: '04',
      title: 'Instant Payment & Clearance',
      description: 'Receive immediate payment on the spot while our crew cleanly loads and clears the space.',
    },
  ],

  galleryPhotos: [
    { id: 'p1', src: pic1, title: 'Scrap Sorting & Yard Operations', category: 'Operations' },
    { id: 'p2', src: pic2, title: 'Metal & Commercial Scrap Collection', category: 'Metal' },
    { id: 'p3', src: pic3, title: 'Office & Electrical Scrap Lot', category: 'Office & IT' },
    { id: 'p4', src: pic4, title: 'Industrial & Iron Scrap Handling', category: 'Industrial' },
    { id: 'p5', src: pic5, title: 'Bulk Scrap Material Inspection', category: 'Operations' },
    { id: 'p6', src: pic6, title: 'Mixed Metal & Hardware Scrap', category: 'Metal' },
    { id: 'p7', src: pic7, title: 'Heavy Iron & Structural Scrap', category: 'Industrial' },
    { id: 'p8', src: pic8, title: 'Commercial Clearance & Loading', category: 'Operations' },
    { id: 'p9', src: pic9, title: 'Sorted Scrap Inventory Ready for Recycling', category: 'Metal' },
  ],

  galleryVideos: [
    {
      id: 'v1',
      src: video1,
      title: 'On-Site Scrap Loading & Clearance',
      description: 'Live field footage of our team handling scrap collection and loading.',
    },
    {
      id: 'v2',
      src: video2,
      title: 'Yard Sorting & Material Handling',
      description: 'Overview of scrap material sorting and processing operations.',
    },
  ],

  faqs: [
    {
      q: 'What are your working hours?',
      a: 'M S Scrap Buyer is open 7 days a week—Monday through Sunday—from 7:00 AM to 11:30 PM, including weekends.',
    },
    {
      q: 'Where are you located and which areas in Kolkata do you cover?',
      a: 'Our office is located at 37, Mcleod St, Park Street, Kolkata, West Bengal 700017. We provide doorstep scrap pickup across Park Street, Central Kolkata, South Kolkata, Salt Lake, New Town, and surrounding industrial zones.',
    },
    {
      q: 'What types of scrap do you buy?',
      a: 'We buy office scrap, computer & IT hardware, old batteries (inverter/UPS/automotive), split & window ACs, iron & steel scrap, industrial machinery scrap, copper, brass, aluminum, and general household/commercial scrap.',
    },
    {
      q: 'Do you handle dismantling and loading for office or AC scrap?',
      a: 'Yes. Our crew brings the required tools and transport to safely dismantle office furniture, IT setups, and old AC units and clear the premises cleanly.',
    },
    {
      q: 'How can I get a quick quote?',
      a: 'Call us directly at 8240040637 or send photos of the scrap items via WhatsApp. We will provide a fair market estimate and schedule a pickup at your convenience.',
    },
  ],
};
