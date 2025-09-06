import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { nurseryApi } from '../services/api';

const ProjectDetail = () => {
  const { id } = useParams();
  const [project, setProject] = useState(null);

  useEffect(() => {
    nurseryApi.getProject(id)
      .then(res => setProject(res.data))
      .catch(err => console.error(err));
  }, [id]);

  if (!project) {
    return <div className="text-center py-32 text-gray-500 text-xl">Loading...</div>;
  }

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Back button */}
        <Link
          to="/projects"
          className="inline-block mb-6 text-green-700 font-semibold hover:underline"
        >
          ← Back to Projects
        </Link>

        {/* Project Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800">{project.name}</h1>
          <p className="text-gray-500 mt-2 text-lg">{project.location}</p>
        </div>

        {/* Main Content */}
        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Image */}
          <div className="rounded-xl overflow-hidden shadow-lg">
            <img
              src={`/images/${project.image}`}
              alt={project.name}
              className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-300"
            />
          </div>

          {/* Details */}
          <div className="flex flex-col gap-6">
            {/* Description */}
            <div className="bg-white p-6 rounded-xl shadow-md">
              <h2 className="text-2xl font-semibold mb-3 text-gray-800">Project Description</h2>
              <p className="text-gray-700 leading-relaxed">{project.description}</p>
            </div>

            {/* Category & Location */}
            <div className="bg-white p-6 rounded-xl shadow-md flex flex-col gap-4">
              <div>
                <h3 className="font-semibold text-lg text-gray-800">Category</h3>
                <p className="text-gray-600">{project.category}</p>
              </div>
              <div>
                <h3 className="font-semibold text-lg text-gray-800">Location</h3>
                <p className="text-gray-600">{project.location}</p>
              </div>
            </div>

            {/* Plant Species */}
            <div className="bg-white p-6 rounded-xl shadow-md">
              <h3 className="font-semibold text-lg mb-3 text-gray-800">Plant Species</h3>
              <ul className="grid grid-cols-2 md:grid-cols-3 gap-2 text-gray-600 max-h-64 overflow-y-auto">
                {project.plantSpecies.map((plant, idx) => (
                  <li key={idx} className="bg-green-50 px-2 py-1 rounded-full text-sm">
                    {plant}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectDetail;
