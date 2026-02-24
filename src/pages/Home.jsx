import React, { useState, useEffect } from 'react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Scissors, Palette, Droplet, Wind, Heart, Sparkles, Clock, Award, MapPin, Phone, Instagram } from 'lucide-react';
import { servicesData, galleryImages } from '../mock/mock';

const Home = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [showFloatingButton, setShowFloatingButton] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      setShowFloatingButton(window.scrollY > 600);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleBookAppointment = () => {
    window.open('https://app.squareup.com/appointments/book/cawpai2bi0vf5x/L2Q6ZEFN42H91/start', '_blank');
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled ? 'bg-white/95 backdrop-blur-md shadow-sm' : 'bg-transparent'
        }`}
      >
        <nav className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <img 
                src="https://customer-assets.emergentagent.com/job_701b02b5-b4f9-4ca2-9dfd-c655f1e10ed5/artifacts/ea345x26_Salon%20Fernanda%20Simples.png" 
                alt="FM Salon Logo" 
                className="h-12 w-12 object-contain"
              />
              <div>
                <h1 className="text-xl font-bold text-gray-900">FM Salon</h1>
                <p className="text-xs text-rose-400">Fernanda Magalhaes</p>
              </div>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <button onClick={() => scrollToSection('about')} className="text-gray-700 hover:text-rose-400 transition-colors text-sm font-medium">
                About
              </button>
              <button onClick={() => scrollToSection('services')} className="text-gray-700 hover:text-rose-400 transition-colors text-sm font-medium">
                Services
              </button>
              <button onClick={() => scrollToSection('gallery')} className="text-gray-700 hover:text-rose-400 transition-colors text-sm font-medium">
                Gallery
              </button>
              <button onClick={() => scrollToSection('contact')} className="text-gray-700 hover:text-rose-400 transition-colors text-sm font-medium">
                Contact
              </button>
              <Button 
                onClick={handleBookAppointment}
                className="bg-rose-400 hover:bg-rose-500 text-white px-6 py-2 transition-all duration-300 hover:shadow-lg"
              >
                Book Appointment
              </Button>
            </div>

            <Button 
              onClick={handleBookAppointment}
              className="md:hidden bg-rose-400 hover:bg-rose-500 text-white px-4 py-2"
            >
              Book Now
            </Button>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="relative pt-24 pb-16 md:pt-32 md:pb-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-rose-50 via-white to-amber-50 opacity-60"></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="inline-block">
                <span className="inline-flex items-center px-4 py-2 bg-rose-100 text-rose-600 rounded-full text-sm font-medium">
                  <Sparkles className="w-4 h-4 mr-2" />
                  20+ Years of Excellence
                </span>
              </div>
              
              <h2 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
                Transform Your Look with Expert Care
              </h2>
              
              <p className="text-lg text-gray-600 leading-relaxed">
                Experience luxury hair services from Aveda-certified professionals. From stunning color transformations to precision cuts, we bring your vision to life.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  onClick={handleBookAppointment}
                  size="lg"
                  className="bg-rose-400 hover:bg-rose-500 text-white px-8 py-6 text-lg transition-all duration-300 hover:shadow-xl hover:scale-105"
                >
                  Book Your Appointment
                </Button>
                <Button 
                  onClick={() => scrollToSection('services')}
                  size="lg"
                  variant="outline"
                  className="border-2 border-gray-300 hover:border-rose-400 text-gray-700 hover:text-rose-400 px-8 py-6 text-lg transition-all duration-300"
                >
                  View Services
                </Button>
              </div>

              <div className="flex items-center space-x-8 pt-4">
                <div className="flex items-center space-x-2 text-gray-600">
                  <Award className="w-5 h-5 text-rose-400" />
                  <span className="text-sm font-medium">Aveda Certified</span>
                </div>
                <div className="flex items-center space-x-2 text-gray-600">
                  <Clock className="w-5 h-5 text-rose-400" />
                  <span className="text-sm font-medium">Flexible Hours</span>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl transform hover:scale-105 transition-transform duration-500">
                <img 
                  src="https://customer-assets.emergentagent.com/job_701b02b5-b4f9-4ca2-9dfd-c655f1e10ed5/artifacts/e7wpfbmj_20260110_140712.jpg"
                  alt="Fernanda Magalhaes"
                  className="w-full h-[600px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
              </div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-rose-400 rounded-full blur-3xl opacity-30"></div>
              <div className="absolute -top-6 -left-6 w-32 h-32 bg-amber-400 rounded-full blur-3xl opacity-30"></div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-gradient-to-b from-white to-gray-50">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h3 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">About Fernanda Magalhaes</h3>
              <div className="w-24 h-1 bg-rose-400 mx-auto"></div>
            </div>

            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <p className="text-lg text-gray-700 leading-relaxed">
                  With over <span className="font-semibold text-rose-500">20 years of experience</span> spanning Brazil and Canada, Fernanda Magalhaes has established herself as a trusted name in professional hair care.
                </p>
                
                <p className="text-lg text-gray-700 leading-relaxed">
                  As an <span className="font-semibold text-rose-500">Aveda Institute certified stylist</span>, Fernanda combines traditional expertise with modern techniques to deliver exceptional results tailored to each client's unique style and needs.
                </p>

                <p className="text-lg text-gray-700 leading-relaxed">
                  At FM Salon, we also have talented professionals specializing in makeup, eyebrow styling, and other beauty services to complete your transformation.
                </p>

                <div className="grid grid-cols-3 gap-6 pt-8">
                  <div className="text-center">
                    <div className="text-4xl font-bold text-rose-400 mb-2">20+</div>
                    <div className="text-sm text-gray-600 font-medium">Years Experience</div>
                  </div>
                  <div className="text-center">
                    <div className="text-4xl font-bold text-rose-400 mb-2">100%</div>
                    <div className="text-sm text-gray-600 font-medium">Satisfaction</div>
                  </div>
                  <div className="text-center">
                    <div className="text-4xl font-bold text-rose-400 mb-2">
                      <Award className="w-10 h-10 mx-auto text-rose-400" />
                    </div>
                    <div className="text-sm text-gray-600 font-medium">Aveda Certified</div>
                  </div>
                </div>
              </div>

              <div className="relative bg-gradient-to-br from-rose-50 to-amber-50 rounded-2xl p-8 shadow-xl">
                <img 
                  src="https://customer-assets.emergentagent.com/job_fm-salon/artifacts/kb96owcy_ChatGPT%20Image%20Feb%2022%2C%202026%2C%2003_02_46%20PM.png"
                  alt="Fernanda Magalhaes - Professional Hair Stylist"
                  className="w-full h-[500px] object-cover rounded-xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h3 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Our Services</h3>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              From precision cuts to stunning color transformations, we offer comprehensive hair care services
            </p>
            <div className="w-24 h-1 bg-rose-400 mx-auto mt-6"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
            {servicesData.map((service, index) => (
              <Card 
                key={index}
                className="border-2 border-gray-100 hover:border-rose-300 transition-all duration-300 hover:shadow-xl group cursor-pointer"
              >
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="bg-rose-50 p-3 rounded-lg group-hover:bg-rose-100 transition-colors">
                      {service.icon}
                    </div>
                    <div className="flex-1">
                      <h4 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-rose-500 transition-colors">
                        {service.name}
                      </h4>
                      <p className="text-sm text-gray-600 leading-relaxed">
                        {service.description}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button 
              onClick={handleBookAppointment}
              size="lg"
              className="bg-rose-400 hover:bg-rose-500 text-white px-10 py-6 text-lg transition-all duration-300 hover:shadow-xl"
            >
              Book Your Service Now
            </Button>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h3 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Our Work</h3>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              See the beautiful transformations we create for our clients
            </p>
            <div className="w-24 h-1 bg-rose-400 mx-auto mt-6"></div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 max-w-7xl mx-auto">
            {galleryImages.map((image, index) => (
              <div 
                key={index}
                className="relative overflow-hidden rounded-xl shadow-lg group cursor-pointer aspect-square"
              >
                <img 
                  src={image}
                  alt={`Gallery ${index + 1}`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gray-900 text-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <h3 className="text-4xl font-bold mb-6">Get In Touch</h3>
                <p className="text-gray-300 text-lg mb-8 leading-relaxed">
                  Ready to transform your look? Book your appointment today or reach out with any questions.
                </p>

                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <MapPin className="w-6 h-6 text-rose-400 flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold text-lg mb-1">Visit Us</h4>
                      <p className="text-gray-300">221 Dougall Avenue</p>
                      <p className="text-gray-300">Windsor, Ontario</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <Phone className="w-6 h-6 text-rose-400 flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold text-lg mb-1">Call Us</h4>
                      <p className="text-gray-300">Available during business hours</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <Instagram className="w-6 h-6 text-rose-400 flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-semibold text-lg mb-1">Follow Us</h4>
                      <a 
                        href="https://www.instagram.com/beauty.by.fernanda/" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-gray-300 hover:text-rose-400 transition-colors"
                      >
                        @beauty.by.fernanda
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gray-800 rounded-2xl p-8 shadow-xl">
                <h4 className="text-2xl font-bold mb-6">Book Your Appointment</h4>
                <p className="text-gray-300 mb-8">
                  Click below to access our online booking system and choose your preferred date and service.
                </p>
                <Button 
                  onClick={handleBookAppointment}
                  size="lg"
                  className="w-full bg-rose-400 hover:bg-rose-500 text-white py-6 text-lg transition-all duration-300 hover:shadow-2xl"
                >
                  Book Appointment Now
                </Button>

                <div className="mt-8 pt-8 border-t border-gray-700">
                  <p className="text-sm text-gray-400 text-center">
                    Powered by Square Appointments
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-8">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-3 mb-4 md:mb-0">
              <img 
                src="https://customer-assets.emergentagent.com/job_701b02b5-b4f9-4ca2-9dfd-c655f1e10ed5/artifacts/ea345x26_Salon%20Fernanda%20Simples.png" 
                alt="FM Salon Logo" 
                className="h-10 w-10 object-contain"
              />
              <div>
                <h5 className="font-bold">Fernanda Magalhaes Salon</h5>
                <p className="text-xs text-gray-400">Excellence in Hair Care</p>
              </div>
            </div>

            <div className="text-center md:text-right">
              <p className="text-sm text-gray-400">
                © 2026 FM Salon. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Book Button */}
      {showFloatingButton && (
        <button
          onClick={handleBookAppointment}
          className="fixed bottom-8 right-8 bg-rose-500 hover:bg-rose-600 text-white p-4 rounded-full shadow-2xl z-50 transition-all duration-300 hover:scale-110 animate-bounce"
          aria-label="Book Appointment"
        >
          <Scissors className="w-6 h-6" />
        </button>
      )}
    </div>
  );
};

export default Home;
