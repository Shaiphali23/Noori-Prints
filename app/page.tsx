"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import {
  Menu,
  X,
  Phone,
  MapPin,
  Mail,
  Star,
  TrendingUp,
  DollarSign,
  ShieldCheck,
  MessageCircle,
  Package,
  Send,
} from "lucide-react";

export default function HomePage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768) {
        setIsMenuOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    e.preventDefault();
    setIsMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = e.currentTarget;

    setIsSubmitting(true);

    setTimeout(() => {
      alert("Demo website form submitted!");

      setIsSubmitting(false);
      form.reset();
    }, 1000);
  };

  const features = [
    {
      icon: Star,
      title: "Premium Quality Sarees",
      desc: "Authentic silk, intricate zari work, and impeccable finishing.",
    },
    {
      icon: TrendingUp,
      title: "Latest Trending Designs",
      desc: "Perfect blend of traditional heritage and modern aesthetics.",
    },
    {
      icon: DollarSign,
      title: "Best Wholesale Rates",
      desc: "Direct from weavers pricing for bulk buyers and resellers.",
    },
    {
      icon: ShieldCheck,
      title: "Trusted Local Business",
      desc: "Decades of experience and countless satisfied customers.",
    },
    {
      icon: MessageCircle,
      title: "Quick WhatsApp Support",
      desc: "Instant assistance for inquiries, orders, and custom requests.",
    },
    {
      icon: Package,
      title: "Bulk Orders Available",
      desc: "Reliable supply chain for boutiques and retail showrooms.",
    },
  ];

  const galleryImages = [
    {
      src: "https://images.unsplash.com/photo-1610313766684-8e151b727799",
      title: "Bridal Collection",
    },
    {
      src: "https://images.unsplash.com/photo-1662712975430-f0387f71f0a2",
      title: "Pure Silk Sarees",
    },
    {
      src: "https://images.unsplash.com/photo-1697684459917-e91efb33a337",
      title: "Party Wear",
    },
    {
      src: "https://images.unsplash.com/photo-1594140700508-0d52fffe633d",
      title: "Wedding Collection",
    },
    {
      src: "https://images.unsplash.com/photo-1610313766455-8041efa361ff",
      title: "Fancy Designer",
    },
    {
      src: "https://images.unsplash.com/photo-1692107153694-3e8861581b1d",
      title: "Wholesale Collection",
    },
  ];

  const testimonials = [
    {
      name: "Priya Sharma",
      quote:
        "Beautiful sarees and trusted quality. The zari work is exceptionally fine and the fabric feels truly premium.",
      rating: 5,
    },
    {
      name: "Meera Gupta",
      quote:
        "Latest designs with best pricing. I bought a bridal saree for my daughter and everyone loved it!",
      rating: 5,
    },
    {
      name: "Ananya Patel",
      quote:
        "Good support and fast response. Being a reseller, their wholesale catalog is a game changer for my business.",
      rating: 5,
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <a href="/" className="text-xl md:text-2xl font-bold text-primary">
              Noori Prints
              <span className="text-secondary text-xs md:text-sm block">
                (Aala Creation)
              </span>
            </a>

            {/* Desktop Menu */}
            <nav className="hidden md:flex space-x-8">
              {["Home", "About", "Collections", "Wholesale", "Contact"].map(
                (item) => (
                  <a
                    key={item}
                    href={`#${item.toLowerCase()}`}
                    onClick={(e) => handleNavClick(e, `#${item.toLowerCase()}`)}
                    className="text-gray-700 hover:text-primary transition-colors font-medium"
                  >
                    {item}
                  </a>
                ),
              )}
            </nav>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-gray-100"
            >
              {isMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <nav className="md:hidden py-4 border-t border-gray-100">
              {["Home", "About", "Collections", "Wholesale", "Contact"].map(
                (item) => (
                  <a
                    key={item}
                    href={`#${item.toLowerCase()}`}
                    onClick={(e) => handleNavClick(e, `#${item.toLowerCase()}`)}
                    className="block py-2 text-gray-700 hover:text-primary transition-colors"
                  >
                    {item}
                  </a>
                ),
              )}
            </nav>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section
        id="home"
        className="relative h-screen min-h-[600px] flex items-center justify-center bg-gradient-to-br from-gray-900 to-gray-800"
      >
        <div className="absolute inset-0 opacity-20">
          <Image
            src="https://images.unsplash.com/photo-1610313766684-8e151b727799"
            alt="Background"
            fill
            className="object-cover"
            priority
          />
        </div>
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 animate-fade-in-up">
            Premium Banarasi Silk Sarees
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-8 animate-fade-in-up">
            Wholesale & Retail - Trusted Since 1990
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up">
            <a
              href="#collections"
              onClick={(e) => handleNavClick(e, "#collections")}
              className="px-8 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-all transform hover:scale-105 font-semibold"
            >
              View Collection
            </a>
            <a
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-all transform hover:scale-105 font-semibold inline-flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-5 h-5" />
              WhatsApp Inquiry
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
              Welcome to Noori Prints
            </h2>
            <div className="w-20 h-1 bg-secondary mx-auto mb-6"></div>
            <p className="text-gray-600 text-lg">
              Rooted in the rich cultural heritage of Varanasi, we specialize in
              authentic Banarasi Silk Sarees, breathtaking bridal collections,
              and contemporary designer drapes. As a leading wholesale supplier
              and retailer, we bring the finest artistry of master weavers
              directly to your wardrobe.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-all text-center group"
              >
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary transition-colors">
                  <feature.icon className="w-8 h-8 text-primary group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Collections Section */}
      <section id="collections" className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
              Our Exquisite Collections
            </h2>
            <div className="w-20 h-1 bg-secondary mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryImages.map((image, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-lg shadow-lg cursor-pointer"
              >
                <div className="relative h-80">
                  <Image
                    src={image.src}
                    alt={image.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-6">
                  <h3 className="text-white text-xl font-bold transform translate-y-0 transition-transform">
                    {image.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Wholesale Section */}
      <section id="wholesale" className="py-20 px-4 bg-primary text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Wholesale Orders Available
          </h2>
          <div className="w-20 h-1 bg-secondary mx-auto mb-6"></div>
          <p className="text-xl mb-8 text-white/90">
            We supply premium Banarasi Sarees for shopkeepers, resellers, and
            bulk buyers with attractive pricing. Grow your business with our
            trusted catalog.
          </p>
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, "#contact")}
            className="inline-block px-8 py-3 bg-secondary text-gray-800 rounded-lg hover:bg-secondary/90 transition-all transform hover:scale-105 font-semibold"
          >
            Get Wholesale Price →
          </a>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
              Client Testimonials
            </h2>
            <div className="w-20 h-1 bg-secondary mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-lg shadow-lg relative"
              >
                <div className="text-secondary text-6xl absolute top-4 left-4 opacity-20">
                  "
                </div>
                <div className="flex text-secondary mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-current" />
                  ))}
                </div>
                <p className="text-gray-600 italic mb-4 relative z-10">
                  "{testimonial.quote}"
                </p>
                <p className="font-bold text-primary">{testimonial.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
              Contact Us Today
            </h2>
            <div className="w-20 h-1 bg-secondary mx-auto"></div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-lg shadow-lg">
                <h3 className="text-2xl font-bold text-primary mb-6">
                  Reach Out to Us
                </h3>

                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <MapPin className="w-6 h-6 text-primary mt-1" />
                    <div>
                      <p className="font-semibold">Visit Us</p>
                      <p className="text-gray-600">
                        Main Market Area, Varanasi
                        <br />
                        Uttar Pradesh - 221001
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <Phone className="w-6 h-6 text-primary mt-1" />
                    <div>
                      <p className="font-semibold">Call Now</p>
                      <p className="text-gray-600">+91 98765 43210</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <MessageCircle className="w-6 h-6 text-green-500 mt-1" />
                    <div>
                      <p className="font-semibold">WhatsApp Support</p>
                      <p className="text-gray-600">
                        Available 10 AM - 8 PM IST
                      </p>
                      <a
                        href="https://wa.me/919876543210"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block mt-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors text-sm"
                      >
                        Chat on WhatsApp
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <Mail className="w-6 h-6 text-primary mt-1" />
                    <div>
                      <p className="font-semibold">Email</p>
                      <p className="text-gray-600">info@nooriprints.com</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white p-6 md:p-8 rounded-lg shadow-lg">
              <h3 className="text-2xl font-bold text-primary mb-6">
                Send an Inquiry
              </h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary"
                    placeholder="Enter your name"
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary"
                      placeholder="Enter your email"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary"
                      placeholder="Enter phone number"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Your Message *
                  </label>
                  <textarea
                    rows={4}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary resize-none"
                    placeholder="Tell us about your requirement (retail/wholesale)..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-all font-semibold disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {isSubmitting ? "Sending..." : "Send Inquiry"}
                  {!isSubmitting && <Send className="w-4 h-4" />}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h3 className="text-2xl font-bold text-primary mb-4">Noori Prints</h3>
          <p className="text-gray-400 mb-4">
            Premium Banarasi Silk Sarees - Wholesale & Retail
          </p>
          <p className="text-gray-500 text-sm">
            © 2026 Noori Prints (Aala Creation). All rights reserved.
          </p>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/919876543210"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-green-500 text-white w-14 h-14 rounded-full flex items-center justify-center shadow-lg hover:bg-green-600 transition-all transform hover:scale-110 z-40"
      >
        <MessageCircle className="w-7 h-7" />
      </a>
    </div>
  );
}
