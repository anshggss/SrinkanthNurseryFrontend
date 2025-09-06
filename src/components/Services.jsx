import React, { useState, useEffect } from 'react';
import { nurseryApi } from '../services/api';

const Services = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const response = await nurseryApi.getServices();
        setServices(response.data);
      } catch (error) {
        console.error('Error fetching services:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-2xl text-green-700">Loading...</div>
      </div>
    );
  }

  return (
    <div>
      {/* Hero Section */}
      <section
        className="relative bg-cover bg-center h-[60vh] flex items-center justify-center"
        style={{ backgroundImage: "url('/images/services-hero.jpg')" }}
      >
        <div className="absolute inset-0 bg-green-900/60"></div>
        <div className="relative text-center text-white px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 drop-shadow-lg">
            Our Services
          </h1>
          <p className="text-xl max-w-3xl mx-auto opacity-90">
            Comprehensive landscaping solutions tailored for urban spaces, highways, and private projects.
          </p>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 bg-gradient-to-b from-white to-green-50">
        <div className="container mx-auto px-4 md:px-0">
          <div className="max-w-5xl mx-auto text-center mb-12">
            <h2 className="text-3xl font-bold text-green-800 mb-4">
              What We Offer
            </h2>
            <p className="text-lg text-gray-700">
              From design to execution, we bring green excellence to every project.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <div
                key={service.id}
                className="bg-white shadow-lg rounded-2xl p-6 text-center hover:shadow-2xl transition-shadow duration-300"
              >
                <div className="text-5xl mb-4 text-green-700">{service.icon}</div>
                <h3 className="text-xl font-semibold mb-3 text-green-800">
                  {service.title}
                </h3>
                <p className="text-gray-600">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
