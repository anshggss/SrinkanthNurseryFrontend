import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { nurseryApi } from '../services/api';

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await nurseryApi.getProjects();
        setProjects(res.data); // API returns { success: true, data: [...] }
      } catch (error) {
        console.error('Error fetching projects:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-2xl text-green-700">Loading Projects...</div>
      </div>
    );
  }

  return (
    <div className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-green-800">Our Projects</h2>
          <p className="text-gray-600 mt-2">
            Showcasing our expertise in landscape transformation
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
  {projects.map((project) => (
    <div
      key={project._id} // ← use _id
      className="project-card bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300 flex flex-col"
    >
      {/* Image + Overlay */}
      <div className="relative h-64 overflow-hidden">
        <img
          src={`/images/${project.image}`}
          alt={project.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/20 opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-center justify-center text-white font-semibold text-lg">
          View Project →
        </div>
        {/* Category badge */}
        <div className="absolute top-3 left-3 bg-green-800 text-white px-3 py-1 rounded-full text-sm">
          {project.category}
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-1 justify-between">
        <div>
          <h3 className="text-xl font-semibold text-gray-800 mb-2">
            {project.name}
          </h3>
          <p className="text-gray-600 mb-4">
            {project.description.substring(0, 120)}...
          </p>
        </div>

        {/* Footer */}
        <div className="flex justify-between items-center mt-auto">
          <span className="text-gray-500 flex items-center gap-1">
            <svg
              className="w-5 h-5 text-green-700"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
              />
            </svg>
            {project.location}
          </span>
          <Link
            to={`/projects/${project._id}`} // ← use _id
            className="text-green-700 font-semibold hover:underline flex items-center gap-1"
          >
            Explore
          </Link>
        </div>
      </div>
    </div>
  ))}
</div>

      </div>
    </div>
  );
};

export default Projects;
