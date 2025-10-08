import React, { useState } from 'react';
import axios from 'axios';
import Spline from '@splinetool/react-spline';
import { Rocket, Globe, Star, Mail, Phone, MapPin, Clock, Send, ArrowRight } from 'lucide-react';
import { reviews, contactInfo, galleryImages } from '../mock';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { toast } from 'sonner';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const HomePage = () => {
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    message: ''
  });

  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [isSubmittingContact, setIsSubmittingContact] = useState(false);
  const [isSubmittingNewsletter, setIsSubmittingNewsletter] = useState(false);

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setIsSubmittingContact(true);
    
    try {
      const response = await axios.post(`${API}/contact`, contactForm);
      
      if (response.data.success) {
        toast.success(response.data.message);
        setContactForm({ name: '', email: '', message: '' });
      }
    } catch (error) {
      console.error('Contact form error:', error);
      toast.error(error.response?.data?.detail || 'Failed to send message. Please try again.');
    } finally {
      setIsSubmittingContact(false);
    }
  };

  const handleNewsletterSubmit = async (e) => {
    e.preventDefault();
    setIsSubmittingNewsletter(true);
    
    try {
      const response = await axios.post(`${API}/newsletter/subscribe`, {
        email: newsletterEmail
      });
      
      if (response.data.success) {
        toast.success(response.data.message);
        setNewsletterEmail('');
      } else {
        toast.info(response.data.message);
        setNewsletterEmail('');
      }
    } catch (error) {
      console.error('Newsletter subscription error:', error);
      toast.error(error.response?.data?.detail || 'Failed to subscribe. Please try again.');
    } finally {
      setIsSubmittingNewsletter(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setContactForm(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Navigation */}
      <header className="dark-header">
        <div className="flex items-center gap-3">
          <img 
            src="https://customer-assets.emergentagent.com/job_66f265cb-3b4e-45bf-ae67-083773b74121/artifacts/sfn21nmp_MJdoQagP1252ul9.jpg" 
            alt="Nebris Space Travel" 
            className="dark-logo"
          />
        </div>
        <nav className="dark-nav">
          <a href="#home" className="dark-nav-link">Home</a>
          <a href="#simulators" className="dark-nav-link">Simulators</a>
          <a href="#pricing" className="dark-nav-link">Pricing</a>
          <a href="#media" className="dark-nav-link">Media</a>
          <a href="#reviews" className="dark-nav-link">Reviews</a>
          <a href="#contact" className="dark-nav-link">Contact</a>
        </nav>
      </header>

      {/* Hero Section with 3D Spline */}
      <section id="home" className="hero-section">
        <div className="hero-content">
          <div className="hero-left">
            <h1 className="display-huge">
              Journey Beyond <br />
              <span className="gradient-text">The Stars</span>
            </h1>
            <p className="body-large" style={{ color: 'rgba(255, 255, 255, 0.85)', marginTop: '24px', maxWidth: '600px' }}>
              Experience the thrill of space exploration with our cutting-edge simulators. 
              From rocket launches to deep space adventures, your cosmic journey starts here.
            </p>
            <div style={{ display: 'flex', gap: '16px', marginTop: '40px' }}>
              <button className="btn-primary">
                Book Your Experience
                <ArrowRight size={20} />
              </button>
              <button className="btn-secondary">
                Learn More
              </button>
            </div>
          </div>
          <div className="hero-right">
            <div className="spline-container">
              <Spline scene="https://prod.spline.design/NbVmy6DPLhY-5Lvg/scene.splinecode" />
            </div>
          </div>
        </div>
      </section>

      {/* About Simulators Section */}
      <section id="simulators" className="section-padding">
        <div className="container-custom">
          <div className="text-center" style={{ marginBottom: '60px' }}>
            <h2 className="display-large">Our Space Simulators</h2>
            <p className="body-medium" style={{ marginTop: '16px', color: 'rgba(255, 255, 255, 0.85)' }}>
              State-of-the-art technology meets immersive space exploration
            </p>
          </div>

          <div className="simulators-grid">
            <Card className="simulator-card">
              <CardHeader>
                <div className="icon-wrapper">
                  <Rocket size={32} />
                </div>
                <CardTitle className="heading-2">Take-Off Simulation</CardTitle>
                <CardDescription className="body-medium">
                  Experience the raw power and intensity of a rocket launch
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="body-small" style={{ color: 'rgba(255, 255, 255, 0.85)' }}>
                  Feel the G-forces as you blast off from Earth's surface. Our advanced motion platform 
                  recreates every vibration and acceleration of a real space launch. Perfect for first-time 
                  space enthusiasts and thrill-seekers alike.
                </p>
              </CardContent>
            </Card>

            <Card className="simulator-card">
              <CardHeader>
                <div className="icon-wrapper">
                  <Globe size={32} />
                </div>
                <CardTitle className="heading-2">Space Exploration</CardTitle>
                <CardDescription className="body-medium">
                  Navigate through galaxies and discover distant worlds
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="body-small" style={{ color: 'rgba(255, 255, 255, 0.85)' }}>
                  Take control of your own spacecraft and explore the cosmos. Visit Mars, Jupiter's moons, 
                  or venture to distant star systems. Our photorealistic graphics and accurate physics 
                  engine provide an authentic space travel experience.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="section-padding" style={{ background: '#121212' }}>
        <div className="container-custom">
          <div className="text-center" style={{ marginBottom: '60px' }}>
            <h2 className="display-large">Choose Your Adventure</h2>
            <p className="body-medium" style={{ marginTop: '16px', color: 'rgba(255, 255, 255, 0.85)' }}>
              Select the perfect experience for your cosmic journey
            </p>
          </div>

          <div className="pricing-grid">
            <Card className="pricing-card">
              <CardHeader>
                <CardTitle className="heading-1">Basic Take-Off</CardTitle>
                <div className="price-tag">
                  <span className="price-amount">€30</span>
                  <span className="price-period">per person</span>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="feature-list">
                  <li><Star size={16} /> 15-minute launch simulation</li>
                  <li><Star size={16} /> Basic cockpit controls</li>
                  <li><Star size={16} /> Earth orbit experience</li>
                  <li><Star size={16} /> Souvenir photo</li>
                </ul>
                <button className="btn-primary" style={{ width: '100%', marginTop: '24px' }}>
                  Book Now
                </button>
              </CardContent>
            </Card>

            <Card className="pricing-card featured-card">
              <div className="featured-badge">Most Popular</div>
              <CardHeader>
                <CardTitle className="heading-1">Advanced Space Explorer</CardTitle>
                <div className="price-tag">
                  <span className="price-amount">€75</span>
                  <span className="price-period">per person</span>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="feature-list">
                  <li><Star size={16} /> 45-minute full experience</li>
                  <li><Star size={16} /> Advanced spacecraft controls</li>
                  <li><Star size={16} /> Visit Moon & Mars</li>
                  <li><Star size={16} /> Multiple scenarios</li>
                  <li><Star size={16} /> HD video recording</li>
                </ul>
                <button className="btn-primary" style={{ width: '100%', marginTop: '24px' }}>
                  Book Now
                </button>
              </CardContent>
            </Card>

            <Card className="pricing-card">
              <CardHeader>
                <CardTitle className="heading-1">Premium Package</CardTitle>
                <div className="price-tag">
                  <span className="price-amount">€100</span>
                  <span className="price-period">per person</span>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="feature-list">
                  <li><Star size={16} /> 90-minute epic journey</li>
                  <li><Star size={16} /> Professional pilot mode</li>
                  <li><Star size={16} /> Deep space exploration</li>
                  <li><Star size={16} /> All scenarios unlocked</li>
                  <li><Star size={16} /> 4K video & photos</li>
                  <li><Star size={16} /> Certificate of completion</li>
                </ul>
                <button className="btn-primary" style={{ width: '100%', marginTop: '24px' }}>
                  Book Now
                </button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Media Gallery Section */}
      <section id="media" className="section-padding">
        <div className="container-custom">
          <div className="text-center" style={{ marginBottom: '60px' }}>
            <h2 className="display-large">Experience Gallery</h2>
            <p className="body-medium" style={{ marginTop: '16px', color: 'rgba(255, 255, 255, 0.85)' }}>
              See what awaits you in our simulators
            </p>
          </div>

          <div className="gallery-grid">
            {galleryImages.map((image) => (
              <div key={image.id} className="gallery-item">
                <img src={image.url} alt={image.title} />
                <div className="gallery-overlay">
                  <h3 className="heading-3">{image.title}</h3>
                  <p className="body-small">{image.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="section-padding" style={{ background: '#121212' }}>
        <div className="container-custom">
          <div className="text-center" style={{ marginBottom: '60px' }}>
            <h2 className="display-large">What Our Explorers Say</h2>
            <p className="body-medium" style={{ marginTop: '16px', color: 'rgba(255, 255, 255, 0.85)' }}>
              Real experiences from real space enthusiasts
            </p>
          </div>

          <div className="reviews-grid">
            {reviews.map((review) => (
              <Card key={review.id} className="review-card">
                <CardHeader>
                  <div className="review-header">
                    <div>
                      <CardTitle className="heading-3">{review.name}</CardTitle>
                      <CardDescription className="body-small">{review.role}</CardDescription>
                    </div>
                    <div className="star-rating">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} size={16} fill="currentColor" />
                      ))}
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="body-medium" style={{ color: 'rgba(255, 255, 255, 0.85)' }}>
                    "{review.text}"
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="newsletter-box">
            <h2 className="heading-1">Stay Connected to the Cosmos</h2>
            <p className="body-medium" style={{ marginTop: '16px', color: 'rgba(255, 255, 255, 0.85)' }}>
              Subscribe to receive updates, special offers, and space news
            </p>
            <form onSubmit={handleNewsletterSubmit} className="newsletter-form">
              <Input
                type="email"
                placeholder="Enter your email"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                required
                className="newsletter-input"
              />
              <button type="submit" className="btn-primary" disabled={isSubmittingNewsletter}>
                {isSubmittingNewsletter ? 'Subscribing...' : 'Subscribe'}
                <Send size={20} />
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section-padding" style={{ background: '#121212' }}>
        <div className="container-custom">
          <div className="text-center" style={{ marginBottom: '60px' }}>
            <h2 className="display-large">Get In Touch</h2>
            <p className="body-medium" style={{ marginTop: '16px', color: 'rgba(255, 255, 255, 0.85)' }}>
              Ready to start your space adventure? Contact us today
            </p>
          </div>

          <div className="contact-grid">
            <div className="contact-info">
              <div className="contact-item">
                <div className="contact-icon">
                  <MapPin size={24} />
                </div>
                <div>
                  <h3 className="heading-3">Address</h3>
                  <p className="body-medium" style={{ color: 'rgba(255, 255, 255, 0.85)' }}>
                    {contactInfo.address}
                  </p>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon">
                  <Phone size={24} />
                </div>
                <div>
                  <h3 className="heading-3">Phone</h3>
                  <p className="body-medium" style={{ color: 'rgba(255, 255, 255, 0.85)' }}>
                    {contactInfo.phone}
                  </p>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon">
                  <Mail size={24} />
                </div>
                <div>
                  <h3 className="heading-3">Email</h3>
                  <p className="body-medium" style={{ color: 'rgba(255, 255, 255, 0.85)' }}>
                    {contactInfo.email}
                  </p>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon">
                  <Clock size={24} />
                </div>
                <div>
                  <h3 className="heading-3">Operating Hours</h3>
                  <p className="body-medium" style={{ color: 'rgba(255, 255, 255, 0.85)' }}>
                    {contactInfo.hours.weekdays}<br />
                    {contactInfo.hours.weekend}
                  </p>
                </div>
              </div>
            </div>

            <Card className="contact-form-card">
              <CardHeader>
                <CardTitle className="heading-2">Send us a message</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleContactSubmit} className="contact-form">
                  <div className="form-group">
                    <label className="body-medium">Name</label>
                    <Input
                      type="text"
                      name="name"
                      value={contactForm.name}
                      onChange={handleInputChange}
                      required
                      placeholder="Your name"
                    />
                  </div>
                  <div className="form-group">
                    <label className="body-medium">Email</label>
                    <Input
                      type="email"
                      name="email"
                      value={contactForm.email}
                      onChange={handleInputChange}
                      required
                      placeholder="your@email.com"
                    />
                  </div>
                  <div className="form-group">
                    <label className="body-medium">Message</label>
                    <Textarea
                      name="message"
                      value={contactForm.message}
                      onChange={handleInputChange}
                      required
                      placeholder="Tell us about your space travel dreams..."
                      rows={5}
                    />
                  </div>
                  <button type="submit" className="btn-primary" style={{ width: '100%' }} disabled={isSubmittingContact}>
                    {isSubmittingContact ? 'Sending...' : 'Send Message'}
                    <Send size={20} />
                  </button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container-custom">
          <div className="footer-content">
            <div className="footer-section">
              <img 
                src="https://customer-assets.emergentagent.com/job_66f265cb-3b4e-45bf-ae67-083773b74121/artifacts/sfn21nmp_MJdoQagP1252ul9.jpg" 
                alt="Nebris Space Travel" 
                style={{ height: '40px', marginBottom: '16px' }}
              />
              <p className="body-small" style={{ color: 'rgba(255, 255, 255, 0.85)' }}>
                Your gateway to the stars. Experience space like never before.
              </p>
            </div>
            <div className="footer-section">
              <h4 className="heading-3">Quick Links</h4>
              <ul className="footer-links">
                <li><a href="#home">Home</a></li>
                <li><a href="#simulators">Simulators</a></li>
                <li><a href="#pricing">Pricing</a></li>
                <li><a href="#contact">Contact</a></li>
              </ul>
            </div>
            <div className="footer-section">
              <h4 className="heading-3">Connect</h4>
              <p className="body-small" style={{ color: 'rgba(255, 255, 255, 0.85)' }}>
                Follow our space journey on social media
              </p>
            </div>
          </div>
          <div className="footer-bottom">
            <p className="body-small" style={{ color: 'rgba(255, 255, 255, 0.85)' }}>
              © 2024 Nebris Space Travel. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;