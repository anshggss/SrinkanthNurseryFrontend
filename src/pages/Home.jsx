import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { nurseryApi } from '../services/api';

const Home = () => {
  const [companyInfo, setCompanyInfo] = useState(null);
  const [services, setServices] = useState([]);
  const [projects, setProjects] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [companyRes, servicesRes, projectsRes, statsRes] = await Promise.all([
          nurseryApi.getCompanyInfo(),
          nurseryApi.getServices(),
          nurseryApi.getProjects(),
          nurseryApi.getStats()
        ]);

        setCompanyInfo(companyRes.data);
        setServices(servicesRes.data.slice(0, 6));
        setProjects(projectsRes.data);
        setStats(statsRes.data);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-2xl text-primary">Loading...</div>
      </div>
    );
  }

  return (
    <div>
      <section
      className="relative bg-cover bg-center bg-no-repeat h-screen flex items-center"
      style={{ backgroundImage: "url('/hero-bg.png')" }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Content */}
      <div className="container relative z-10 text-center flex flex-col gap-4 items-center px-4">
        <h1 className="text-4xl font-bold mb-6 text-white drop-shadow-lg">
          Transforming Landscapes, Creating Green Havens
        </h1>
        <p className="text-xl mb-8 max-w-3xl mx-auto opacity-90 text-white drop-shadow">
          With over 17 years of experience, Srikanth Nursery specializes in
          professional landscaping, garden design, and plant cultivation across
          Hyderabad and Telangana.
        </p>
        <div className="flex flex-col md:flex-row gap-4 justify-center">
          <Link
            to="/projects"
            className="btn btn-primary px-6 py-3 rounded-xl shadow-lg"
          >
            View Our Projects
          </Link>
          <Link
            to="/contact"
            className="btn btn-primary px-6 py-3 rounded-xl shadow-lg"
          >
            Get Quote
          </Link>
        </div>
      </div>
    </section>

      {stats && (
        <section className="py-16 bg-gray-50">
          <div className="container">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="stat-card">
                <span className="stat-number">{stats.experience}+</span>
                <span className="stat-label">Years Experience</span>
              </div>
              <div className="stat-card">
                <span className="stat-number">{stats.totalProjects}+</span>
                <span className="stat-label">Projects Completed</span>
              </div>
              <div className="stat-card">
                <span className="stat-number">{stats.area}</span>
                <span className="stat-label">Nursery Area</span>
              </div>
              <div className="stat-card">
                <span className="stat-number">{stats.turnover}</span>
                <span className="stat-label">Annual Turnover</span>
              </div>
            </div>
          </div>
        </section>
      )}

      <section className="py-16">
        <div className="container flex flex-col gap-4">
          <div className="text-center mb-12">
            <h2 className="section-title">Our Services</h2>
            <p className="section-subtitle">
              Comprehensive landscaping solutions for all your green space needs
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <div key={service.id} className="card p-6">
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-semibold mb-3 text-gray-800">
                  {service.title}
                </h3>
                <p className="text-gray-600">{service.description}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/services" className="btn btn-primary pt-2">
              View All Services
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50 overflow-hidden">
        <div className="container flex flex-col gap-4">
          <div className="text-center mb-12">
            <h2 className="section-title">Featured Projects</h2>
            <p className="section-subtitle">
              Showcasing our expertise in landscape transformation
            </p>
          </div>
          
          <div className="relative overflow-hidden flex gap-2">
            <div className="carousel-container py-4">
              <div className="carousel-track">
                {[...projects, ...projects].map((project, index) => (
                  <div key={`${project.id}-${index}`} className="carousel-item">
                    <div className="project-card">
                      {/* Image Container */}
                      <div className="card-image-container">
                        <img
                          src={`/images/${project.image}`}
                          alt={project.name}
                          className="card-image"
                        />
                        <div className="card-overlay">
                          <span className="view-project">View Project →</span>
                        </div>
                        {/* Category Badge */}
                        <div className="category-badge">
                          {project.category}
                        </div>
                      </div>
                      
                      {/* Content */}
                      <div className="card-content">
                        <h3 className="card-title">
                          {project.name}
                        </h3>
                        <p className="card-description">
                          {project.description.substring(0, 120)}...
                        </p>
                        
                        {/* Footer */}
                        <div className="card-footer">
                          <div className="location">
                            <svg className="location-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                            <span>{project.location}</span>
                          </div>
                          <Link to={`/projects/${project.id}`} className="card-link">
                            <span>Explore</span>
                            <svg className="arrow-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          <div className="text-center mt-12">
            <Link to="/projects" className="btn btn-primary">
              View All Projects
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 bg-primary text-black">
        <div className="container text-center">
          <h2 className="text-3xl font-bold mb-4">
            Ready to Transform Your Space?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Get in touch with our landscaping experts for a consultation
          </p>
          <Link to="/contact" className="btn text-white">
            Contact Us Today
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
