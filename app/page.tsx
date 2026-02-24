'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ChevronRight, MapPin, Bed, MessageSquare, Phone, Mail, MapIcon, Star } from 'lucide-react'

interface Property {
  id: number
  title: string
  price: string
  location: string
  beds: number
  image: string
  shortDesc: string
}

interface Testimonial {
  id: number
  name: string
  role: string
  text: string
  rating: number
}

const properties: Property[] = [
  {
    id: 1,
    title: 'Luxury 3-Bedroom Apartment',
    price: '₦45,000,000',
    location: 'Lekki, Lagos',
    beds: 3,
    image: '/property-1.jpg',
    shortDesc: 'Modern luxury apartment with premium finishes and contemporary design.'
  },
  {
    id: 2,
    title: 'Executive 4-Bedroom Villa',
    price: '₦85,000,000',
    location: 'Ikoyi, Lagos',
    beds: 4,
    image: '/property-2.jpg',
    shortDesc: 'Spacious villa with private garden and swimming pool.'
  },
  {
    id: 3,
    title: 'Premium 2-Bedroom Penthouse',
    price: '₦62,000,000',
    location: 'Victoria Island, Lagos',
    beds: 2,
    image: '/property-3.jpg',
    shortDesc: 'High-rise penthouse with panoramic city views and luxury amenities.'
  },
  {
    id: 4,
    title: 'Estate 5-Bedroom Mansion',
    price: '₦125,000,000',
    location: 'Abuja, Nigeria',
    beds: 5,
    image: '/property-4.jpg',
    shortDesc: 'Premium residential mansion in exclusive gated estate.'
  }
]

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Chioma Okonkwo',
    role: 'Property Buyer',
    text: 'Property4Naija made finding my dream home incredibly easy. The team was professional and supportive throughout the entire process.',
    rating: 5
  },
  {
    id: 2,
    name: 'Tunde Adeleke',
    role: 'Real Estate Investor',
    text: 'Outstanding service and excellent property selection. They truly understand the Nigerian real estate market.',
    rating: 5
  },
  {
    id: 3,
    name: 'Zainab Mohammed',
    role: 'First-Time Buyer',
    text: 'Professional, trustworthy, and customer-focused. I highly recommend Property4Naija to anyone looking for quality properties.',
    rating: 5
  }
]

export default function Home() {
  const [activeNav, setActiveNav] = useState('home')
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    alert(`Thank you ${formData.name}! We'll contact you soon.`)
    setFormData({ name: '', email: '', phone: '', message: '' })
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-background border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg">P</span>
              </div>
              <span className="font-bold text-xl hidden sm:inline">Property4Naija</span>
            </div>
            <div className="hidden md:flex gap-8">
              <a href="#home" className="hover:text-primary transition">Home</a>
              <a href="#listings" className="hover:text-primary transition">Properties</a>
              <a href="#about" className="hover:text-primary transition">About</a>
              <a href="#testimonials" className="hover:text-primary transition">Reviews</a>
              <a href="#contact" className="hover:text-primary transition">Contact</a>
            </div>
            <button className="hidden md:block px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition">
              Schedule Tour
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative py-12 sm:py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 text-balance">
                Find Your Dream <span className="text-primary">Property</span> in Nigeria
              </h1>
              <p className="text-lg text-muted-foreground mb-8 text-pretty">
                Discover premium residential and commercial properties across Nigeria. We connect you with exceptional homes and investment opportunities.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:opacity-90 transition flex items-center justify-center gap-2">
                  Explore Properties <ChevronRight size={20} />
                </button>
                <button className="px-8 py-3 border-2 border-primary text-primary rounded-lg font-semibold hover:bg-primary hover:text-primary-foreground transition">
                  Schedule Inspection
                </button>
              </div>
            </div>
            <div className="relative h-96 rounded-lg overflow-hidden shadow-2xl">
              <Image
                src="/property-hero.jpg"
                alt="Luxury Property"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Properties Section */}
      <section id="listings" className="py-20 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Featured Properties</h2>
            <p className="text-lg text-muted-foreground">
              Handpicked premium properties across Nigeria's best locations
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {properties.map((property) => (
              <div key={property.id} className="bg-background rounded-lg overflow-hidden shadow-md hover:shadow-xl transition">
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={property.image}
                    alt={property.title}
                    fill
                    className="object-cover hover:scale-105 transition duration-300"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-lg mb-2">{property.title}</h3>
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-primary text-xl font-bold">
                      {property.price}
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <MapPin size={16} />
                      {property.location}
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Bed size={16} />
                      {property.beds} Bedrooms
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground mb-4">{property.shortDesc}</p>
                  <button className="w-full px-4 py-2 bg-primary text-primary-foreground rounded hover:opacity-90 transition font-semibold">
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold mb-6">About Property4Naija</h2>
              <p className="text-lg text-muted-foreground mb-6">
                We are Nigeria's leading real estate platform, dedicated to connecting buyers, sellers, and investors with premium properties. With over a decade of experience, we understand the Nigerian market inside and out.
              </p>
              <div className="space-y-4 mb-8">
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary flex items-center justify-center flex-shrink-0">
                    <span className="text-primary-foreground font-bold">✓</span>
                  </div>
                  <div>
                    <h3 className="font-bold mb-2">Verified Properties</h3>
                    <p className="text-muted-foreground">All properties are thoroughly verified and documented.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary flex items-center justify-center flex-shrink-0">
                    <span className="text-primary-foreground font-bold">✓</span>
                  </div>
                  <div>
                    <h3 className="font-bold mb-2">Expert Agents</h3>
                    <p className="text-muted-foreground">Professional team with deep market knowledge and customer focus.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary flex items-center justify-center flex-shrink-0">
                    <span className="text-primary-foreground font-bold">✓</span>
                  </div>
                  <div>
                    <h3 className="font-bold mb-2">Legal Support</h3>
                    <p className="text-muted-foreground">We ensure all legal documentation is handled professionally.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative h-96 rounded-lg overflow-hidden shadow-lg">
              <Image
                src="/property-2.jpg"
                alt="About Property4Naija"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Client Testimonials</h2>
            <p className="text-lg text-muted-foreground">
              Hear from our satisfied customers
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className="bg-background p-6 rounded-lg shadow-md">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={16} className="fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-4 italic">"{testimonial.text}"</p>
                <div>
                  <h3 className="font-bold">{testimonial.name}</h3>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">Ready to Find Your Perfect Property?</h2>
          <p className="text-lg mb-8 opacity-90">
            Let our expert team guide you through every step of your property journey.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-3 bg-primary-foreground text-primary rounded-lg font-semibold hover:opacity-90 transition">
              Book Free Consultation
            </button>
            <button className="px-8 py-3 border-2 border-primary-foreground rounded-lg font-semibold hover:bg-primary-foreground hover:text-primary transition">
              View All Properties
            </button>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold mb-8">Get In Touch</h2>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary flex items-center justify-center flex-shrink-0">
                    <Phone className="text-primary-foreground" size={20} />
                  </div>
                  <div>
                    <h3 className="font-bold mb-1">Call Us</h3>
                    <p className="text-muted-foreground">+234 (0) 1 234 567 89</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary flex items-center justify-center flex-shrink-0">
                    <Mail className="text-primary-foreground" size={20} />
                  </div>
                  <div>
                    <h3 className="font-bold mb-1">Email</h3>
                    <p className="text-muted-foreground">info@property4naija.com</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary flex items-center justify-center flex-shrink-0">
                    <MapIcon className="text-primary-foreground" size={20} />
                  </div>
                  <div>
                    <h3 className="font-bold mb-1">Address</h3>
                    <p className="text-muted-foreground">Victoria Island, Lagos, Nigeria</p>
                  </div>
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-2">Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Your name"
                  className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="your@email.com"
                  className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Phone</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="+234..."
                  className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Tell us about your property needs..."
                  rows={4}
                  className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:opacity-90 transition"
              >
                Send Message
              </button>
            </form>
          </div>

          {/* Map Placeholder */}
          <div className="mt-16 rounded-lg overflow-hidden shadow-lg h-80 bg-muted flex items-center justify-center">
            <div className="text-center">
              <MapIcon size={48} className="text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">Interactive map location: Victoria Island, Lagos</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-bold text-lg mb-4">Property4Naija</h3>
              <p className="text-sm opacity-90">Your trusted partner in finding premium properties across Nigeria.</p>
            </div>
            <div>
              <h3 className="font-bold mb-4">Quick Links</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:underline">Browse Properties</a></li>
                <li><a href="#" className="hover:underline">About Us</a></li>
                <li><a href="#" className="hover:underline">Contact</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4">Services</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:underline">Buy Property</a></li>
                <li><a href="#" className="hover:underline">Sell Property</a></li>
                <li><a href="#" className="hover:underline">Rent Property</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4">Follow Us</h3>
              <div className="flex gap-4">
                <a href="#" className="hover:opacity-80">Facebook</a>
                <a href="#" className="hover:opacity-80">Instagram</a>
                <a href="#" className="hover:opacity-80">Twitter</a>
              </div>
            </div>
          </div>
          <div className="border-t border-primary-foreground border-opacity-20 pt-8 text-sm text-center opacity-90">
            <p>&copy; 2024 Property4Naija. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
