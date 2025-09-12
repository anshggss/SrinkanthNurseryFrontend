import React, { useState, useEffect } from 'react';
import { nurseryApi } from '../services/api';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [companyInfo, setCompanyInfo] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  useEffect(() => {
    const fetchCompanyInfo = async () => {
      try {
        const response = await nurseryApi.getCompanyInfo();
        setCompanyInfo(response.data);
      } catch (error) {
        console.error('Error fetching company info:', error);
      }
    };

    fetchCompanyInfo();
  }, []);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitMessage('');

    try {
      const response = await nurseryApi.submitContact(formData);
      setSubmitMessage(response.message);
      setFormData({ name: '', email: '', phone: '', message: '' });
    } catch (error) {
      setSubmitMessage('Failed to send message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
  <section className="py-16">
    <div className="container mx-auto px-4">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4 text-gray-800">Contact Us</h1>
        <p className="text-lg text-gray-600">
          Get in touch with our landscaping experts for your next project
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-12">
        {/* Contact Form */}
        <div>
          <h2 className="text-2xl font-bold mb-6 text-gray-800">Send us a Message</h2>
          <form onSubmit={handleSubmit} className="space-y-6">
  <input
    type="text"
    name="name"
    value={formData.name}
    onChange={handleInputChange}
    placeholder="Full Name *"
    className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-400"
    required
  />
  <input
    type="email"
    name="email"
    value={formData.email}
    onChange={handleInputChange}
    placeholder="Email Address *"
    className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-400"
    required
  />
  <input
    type="tel"
    name="phone"
    value={formData.phone}
    onChange={handleInputChange}
    placeholder="Phone Number"
    className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-400"
  />
  <textarea
    name="message"
    value={formData.message}
    onChange={handleInputChange}
    rows="5"
    placeholder="Your Message *"
    className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-400 resize-none"
    required
  ></textarea>
  <button
    type="submit"
    disabled={isSubmitting}
    className="w-full py-3 bg-indigo-500 text-white font-semibold rounded-lg hover:bg-indigo-600 transition"
  >
    {isSubmitting ? 'Sending...' : 'Send Message'}
  </button>
</form>

        </div>

        {/* Get in Touch */}
        <div>
          <h2 className="text-2xl font-bold mb-6 text-gray-800">Get in Touch</h2>

          {companyInfo && (
            <div className="space-y-6">
              {[
                {
                  icon: '📍',
                  title: 'Address',
                  value: companyInfo.contact.address,
                  color: 'bg-red-100 text-red-600'
                },
                {
                  icon: '📞',
                  title: 'Phone',
                  value: (
                    <div className='flex space-x-2'><a href={`tel:${companyInfo.contact.phone1}`} className="underline hover:text-red-500">
                      {companyInfo.contact.phone1}
                    </a>
                    <a href={`tel:${companyInfo.contact.phone2}`} className="underline hover:text-red-500">
                      {companyInfo.contact.phone2}
                    </a></div>
                    
                  ),
                  color: 'bg-green-100 text-green-600'
                },
                {
                  icon: '✉️',
                  title: 'Email',
                  value: (
                    <div className='flex space-x-2'><a href={`mailto:${companyInfo.contact.email}`} className="underline hover:text-green-500">
                      {companyInfo.contact.email}
                    </a>
                    <a href={`mailto:${companyInfo.contact.sparemail}`} className="underline hover:text-green-500">
                      {companyInfo.contact.sparemail}
                    </a>
                    </div> 
                  ),
                  color: 'bg-blue-100 text-blue-600'
                },
                {
                  icon: '🕐',
                  title: 'Business Hours',
                  value: (
                    <>
                      Monday - Saturday: 9:00 AM - 6:00 PM<br />
                      Sunday: 10:00 AM - 4:00 PM
                    </>
                  ),
                  color: 'bg-yellow-100 text-yellow-600'
                }
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-start space-x-4 p-4 rounded-lg shadow hover:shadow-lg transition-shadow"
                >
                  <div className={`flex items-center justify-center w-12 h-12 rounded-full ${item.color} text-2xl`}>
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800 mb-1">{item.title}</h3>
                    <div className="text-gray-700">{item.value}</div>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="mt-8">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Why Choose Us?</h3>
            <ul className="space-y-3">
              {[
                '17+ years of experience',
                '20 acres nursery facility',
                'Government & private clients',
                'Complete landscaping solutions',
                'Professional maintenance services'
              ].map((item, idx) => (
                <li key={idx} className="flex items-center space-x-2 text-gray-700">
                  <span className="text-gradient font-bold text-xl">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>
</div>

  );
};

export default Contact;
