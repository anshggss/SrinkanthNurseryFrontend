import React, { useState, useEffect } from 'react';
import { nurseryApi } from '../services/api';
import { motion } from 'framer-motion';

const About = () => {
  const [companyInfo, setCompanyInfo] = useState(null);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [companyRes, statsRes] = await Promise.all([
          nurseryApi.getCompanyInfo(),
          nurseryApi.getStats()
        ]);

        setCompanyInfo(companyRes.data);
        setStats(statsRes.data);
      } catch (error) {
        console.error('Error fetching about us data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-2xl text-green-700 animate-pulse">Loading...</div>
      </div>
    );
  }

  const galleryImages = [
    './images/about-images/image1.png',
    './images/about-images/highway1.png',
    './images/about-images/highway2.png',
    './images/about-images/image4.png',
    './images/about-images/image5.png',
    './images/about-images/image6.png',
    './images/about-images/image7.png',
  ];

  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } }
  };

  return (
    <div className="relative">
      {/* Hero Section */}
      <section
        className="relative bg-cover bg-center h-[60vh] flex items-center justify-center"
        style={{ backgroundImage: "url('/images/about-hero.jpg')" }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-green-900/80 to-green-700/50"></div>
        <motion.div 
          className="relative text-center text-white px-4"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4 drop-shadow-lg">
            About Us
          </h1>
          <p className="text-xl max-w-3xl mx-auto opacity-90">
            {companyInfo?.tagline || 'Transforming landscapes into thriving green spaces across Hyderabad and Telangana.'}
          </p>
        </motion.div>
      </section>

      {/* Section 1: Who We Are */}
      <motion.section
        className="py-16 bg-green-50"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <div className="container mx-auto px-6 lg:px-20 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-5xl font-bold text-green-800 mb-6">Who We Are</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Srikanth Nursery (est. 2008) and its sister concern Laxmi Associates (est. 2013) have been transforming outdoor spaces for over 17 years. We combine deep horticultural knowledge with innovative landscape design to deliver exceptional projects for both private clients and government departments.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Vision: To be the leading landscape design and build firm in Telangana, recognized for quality, sustainability, and creative landscapes.
            </p>
          </div>
          <div className="flex justify-center">
            <img
              src="./images/about-images/about-image.png"
              alt="Srikanth Nursery"
              className="rounded-2xl shadow-lg max-h-[400px] object-cover transition-transform transform hover:scale-105"
            />
          </div>
        </div>
      </motion.section>

      {/* Section 2: Government Projects */}
      <motion.section
        className="py-16 bg-white"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <div className="container mx-auto px-6 lg:px-20 grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1">
            <h2 className="text-4xl font-bold text-green-800 mb-6">Government Projects</h2>
            <p className="text-gray-700 mb-4">
              We specialize in large-scale landscaping projects for government departments including HMDA, Municipal Departments, and the Forest Department. Our expertise covers central medians, avenue plantations along highways, and the development and maintenance of parks.
            </p>
            <p className="text-gray-700">
              Recent projects include Gandipet Lake Front Park, NH-163 Warangal Highway, and Nirmal District Collectorate.
            </p>
          </div>
          <div className="flex flex-col gap-6 order-1 md:order-2">
            <img src={galleryImages[4]} alt="Government Project 1" className="rounded-xl shadow-md object-cover max-h-60 w-full hover:scale-105 transition-transform" />
            <img src={galleryImages[6]} alt="Government Project 2" className="rounded-xl shadow-md object-cover max-h-60 w-full hover:scale-105 transition-transform" />
          </div>
        </div>
      </motion.section>

      {/* Section 3: Urban Development & Highways */}
      <motion.section
        className="py-16 bg-green-50"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <div className="container mx-auto px-6 lg:px-20 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold text-green-800 mb-6">Urban Development & Highways</h2>
            <p className="text-gray-700 mb-4">
              Our work along national highways and urban corridors focuses on creating sustainable, visually appealing green spaces. We have successfully developed avenue plantations, themed parks, and roadside beautification projects that meet both safety and aesthetic standards.
            </p>
            <p className="text-gray-700">
              Key projects: Mayuri Nagar Rock Garden, Jai Hind Colony Park, Nanded Highway, and Gajwel Ring Road.
            </p>
          </div>
          <div className="flex flex-col gap-6">
            <img src={galleryImages[1]} alt="Urban Development 1" className="rounded-xl shadow-md object-cover max-h-60 w-full hover:scale-105 transition-transform" />
            <img src={galleryImages[2]} alt="Urban Development 2" className="rounded-xl shadow-md object-cover max-h-60 w-full hover:scale-105 transition-transform" />
          </div>
        </div>
      </motion.section>

      {/* Section 4: Residential & Commercial Landscaping */}
      <motion.section
        className="py-16 bg-white"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <div className="container mx-auto px-6 lg:px-20 grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1">
            <h2 className="text-4xl font-bold text-green-800 mb-6">Residential & Commercial Landscaping</h2>
            <p className="text-gray-700 mb-4">
              From private estates to commercial complexes, we provide full landscaping services including garden design, plant selection, irrigation systems, and regular maintenance. Our attention to detail ensures thriving, sustainable, and aesthetically pleasing landscapes.
            </p>
            <p className="text-gray-700">
              Notable private clients include G. Square Developers (Chennai) with a total project value of ₹5 Crore.
            </p>
          </div>
          <div className="flex flex-col gap-6 order-1 md:order-2">
            <img src={galleryImages[4]} alt="Residential Project 1" className="rounded-xl shadow-md object-cover max-h-60 w-full hover:scale-105 transition-transform" />
            <img src={galleryImages[5]} alt="Residential Project 2" className="rounded-xl shadow-md object-cover max-h-60 w-full hover:scale-105 transition-transform" />
            <img src={galleryImages[6]} alt="Residential Project 3" className="rounded-xl shadow-md object-cover max-h-60 w-full hover:scale-105 transition-transform" />
          </div>
        </div>
      </motion.section>

      {/* Stats Section */}
      {stats && (
        <motion.section
          className="py-20 bg-green-50"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="bg-white rounded-2xl shadow-md p-10 flex flex-col items-center justify-center min-h-[220px] hover:shadow-lg transition">
                <span className="block text-5xl font-extrabold text-green-800">{stats.experience}+</span>
                <p className="mt-4 text-gray-600 text-lg font-medium">Years Experience</p>
              </div>
              <div className="bg-white rounded-2xl shadow-md p-10 flex flex-col items-center justify-center min-h-[220px] hover:shadow-lg transition">
                <span className="block text-5xl font-extrabold text-green-800">{stats.totalProjects}+</span>
                <p className="mt-4 text-gray-600 text-lg font-medium">Projects Completed</p>
              </div>
              <div className="bg-white rounded-2xl shadow-md p-10 flex flex-col items-center justify-center min-h-[220px] hover:shadow-lg transition">
                <span className="block text-5xl font-extrabold text-green-800">{stats.area}</span>
                <p className="mt-4 text-gray-600 text-lg font-medium">Nursery Area</p>
              </div>
              <div className="bg-white rounded-2xl shadow-md p-10 flex flex-col items-center justify-center min-h-[220px] hover:shadow-lg transition">
                <span className="block text-5xl font-extrabold text-green-800">{stats.turnover}</span>
                <p className="mt-4 text-gray-600 text-lg font-medium">Annual Turnover</p>
              </div>
            </div>
          </div>
        </motion.section>
      )}
    </div>
  );
};

export default About;
