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
          <a href="#home" className="dark-nav-link">Acasă</a>
          <a href="#simulators" className="dark-nav-link">Simulatoare</a>
          <a href="#pricing" className="dark-nav-link">Prețuri</a>
          <a href="#media" className="dark-nav-link">Media</a>
          <a href="#reviews" className="dark-nav-link">Recenzii</a>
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
              Trăiește emoția explorării spațiale cu simulatoarele noastre de ultimă generație. 
              De la lansări de rachete până la aventuri în spațiul îndepărtat, călătoria ta cosmică începe aici.
            </p>
            <div style={{ display: 'flex', gap: '16px', marginTop: '40px' }}>
              <button className="btn-primary">
                Rezervă Acum
                <ArrowRight size={20} />
              </button>
              <button className="btn-secondary">
                Află mai multe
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
            <h2 className="display-large">Simulatoarele noastre</h2>
            <p className="body-medium" style={{ marginTop: '16px', color: 'rgba(255, 255, 255, 0.85)' }}>
              Tehnologia de ultimă generație se îmbină cu explorarea spațială captivantă
            </p>
          </div>

          <div className="simulators-grid">
            <Card className="simulator-card">
              <CardHeader>
                <div className="icon-wrapper">
                  <Rocket size={32} />
                </div>
                <CardTitle className="heading-2">Simulare de decolare</CardTitle>
                <CardDescription className="body-medium">
                  Experimentați puterea brută și intensitatea lansării unei rachete
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="body-small" style={{ color: 'rgba(255, 255, 255, 0.85)' }}>
                  Închide ochii și imaginează-ți cum Pământul se îndepărtează sub tine.
                  Fiecare vibrație, fiecare accelerație — recreate cu precizie în simulatorul nostru.
                  O călătorie între știință și senzație, pentru visători și exploratori deopotrivă.
                </p>
              </CardContent>
            </Card>

            <Card className="simulator-card">
              <CardHeader>
                <div className="icon-wrapper">
                  <Globe size={32} />
                </div>
                <CardTitle className="heading-2">Explorarea Spațiului</CardTitle>
                <CardDescription className="body-medium">
                  Călătorește printre galaxii și descoperă lumi îndepărtate.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="body-small" style={{ color: 'rgba(255, 255, 255, 0.85)' }}>
                  Preia controlul navei tale și explorează cosmosul. 
                  Vizitează Marte, lunile lui Jupiter sau alte sisteme stelare îndepărtate, 
                  cu grafică realistă și fizică precisă pentru o experiență autentică de călătorie spațială.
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
            <h2 className="display-large">Alege experiența</h2>
            <p className="body-medium" style={{ marginTop: '16px', color: 'rgba(255, 255, 255, 0.85)' }}>
              Alege experiența ideală pentru călătoria ta cosmică.
            </p>
          </div>

          <div className="pricing-grid">
            <Card className="pricing-card">
              <CardHeader>
                <CardTitle className="heading-1">Decolare de bază</CardTitle>
                <div className="price-tag">
                  <span className="price-amount">€30</span>
                  <span className="price-period">de persoană</span>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="feature-list">
                  <li><Star size={16} /> Simulare de lansare de 15 minute</li>
                  <li><Star size={16} /> Controale de bază ale cabinei</li>
                  <li><Star size={16} /> Experiență în orbita Pământului</li>
                  <li><Star size={16} /> Fotografie suvenir</li>
                </ul>
                <button className="btn-primary" style={{ width: '100%', marginTop: '24px' }}>
                  Rezervă Acum
                </button>
              </CardContent>
            </Card>

            <Card className="pricing-card featured-card">
              <div className="featured-badge">Cel mai popular</div>
              <CardHeader>
                <CardTitle className="heading-1">Explorator spațial avansat</CardTitle>
                <div className="price-tag">
                  <span className="price-amount">€75</span>
                  <span className="price-period">de persoană</span>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="feature-list">
                  <li><Star size={16} /> Experiență completă de 45 de minute</li>
                  <li><Star size={16} /> Controale avansate ale navei spațiale</li>
                  <li><Star size={16} /> Vizitează Luna și Marte</li>
                  <li><Star size={16} /> Scenarii Multiple</li>
                  <li><Star size={16} /> Înregistrare video HD</li>
                </ul>
                <button className="btn-primary" style={{ width: '100%', marginTop: '24px' }}>
                  Rezervă Acum
                </button>
              </CardContent>
            </Card>

            <Card className="pricing-card">
              <CardHeader>
                <CardTitle className="heading-1">Pachet Premium</CardTitle>
                <div className="price-tag">
                  <span className="price-amount">€100</span>
                  <span className="price-period">de persoana</span>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="feature-list">
                  <li><Star size={16} /> Călătorie epică de 90 de minute</li>
                  <li><Star size={16} /> Mod pilot profesionist</li>
                  <li><Star size={16} /> Explorare a spațiului îndepărtat</li>
                  <li><Star size={16} /> Toate scenariile deblocate</li>
                  <li><Star size={16} /> Video și fotografii 4K</li>
                  <li><Star size={16} /> Certificat de participare</li>
                </ul>
                <button className="btn-primary" style={{ width: '100%', marginTop: '24px' }}>
                  Rezervă Acum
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
            <h2 className="display-large">Galerie Experiențe</h2>
            <p className="body-medium" style={{ marginTop: '16px', color: 'rgba(255, 255, 255, 0.85)' }}>
              Descoperă ce te așteaptă în simulatoarele noastre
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
            <h2 className="display-large">Ce Spun Exploratorii Noștri</h2>
            <p className="body-medium" style={{ marginTop: '16px', color: 'rgba(255, 255, 255, 0.85)' }}>
              Experiențe reale de la pasionați adevărați de spațiu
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
            <h2 className="heading-1">Rămâi conectat la cosmos</h2>
            <p className="body-medium" style={{ marginTop: '16px', color: 'rgba(255, 255, 255, 0.85)' }}>
              Abonează-te pentru a primi noutăți, oferte speciale și știri din domeniul spațial
            </p>
            <form onSubmit={handleNewsletterSubmit} className="newsletter-form">
              <Input
                type="email"
                placeholder="Introduce-ți email-ul"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                required
                className="newsletter-input"
              />
              <button type="submit" className="btn-primary" disabled={isSubmittingNewsletter}>
                {isSubmittingNewsletter ? 'Abonare...' : 'Abonează-te'}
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
            <h2 className="display-large">Ia legătura</h2>
            <p className="body-medium" style={{ marginTop: '16px', color: 'rgba(255, 255, 255, 0.85)' }}>
              Gata să începi aventura spațială? Contactează-ne azi.
            </p>
          </div>

          <div className="contact-grid">
            <div className="contact-info">
              <div className="contact-item">
                <div className="contact-icon">
                  <MapPin size={24} />
                </div>
                <div>
                  <h3 className="heading-3">Adresă</h3>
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
                  <h3 className="heading-3">Telefon</h3>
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
                  <h3 className="heading-3">Program de Funcționare</h3>
                  <p className="body-medium" style={{ color: 'rgba(255, 255, 255, 0.85)' }}>
                    {contactInfo.hours.weekdays}<br />
                    {contactInfo.hours.saturday}<br />
                    {contactInfo.hours.sunday}
                  </p>
                </div>
              </div>
            </div>

            <Card className="contact-form-card">
              <CardHeader>
                <CardTitle className="heading-2">Trimite-ne un mesaj</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleContactSubmit} className="contact-form">
                  <div className="form-group">
                    <label className="body-medium">Nume</label>
                    <Input
                      type="text"
                      name="name"
                      value={contactForm.name}
                      onChange={handleInputChange}
                      required
                      placeholder="Numele tău"
                    />
                  </div>
                  <div className="form-group">
                    <label className="body-medium">Prenume</label>
                    <Input
                      type="text"
                      name="surname"
                      value={contactForm.surname}
                      onChange={handleInputChange}
                      required
                      placeholder="Prenumele tău"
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
                      placeholder="exemplu@gmail.com"
                    />
                  </div>
                  <div className="form-group">
                    <label className="body-medium">Mesaj</label>
                    <Textarea
                      name="message"
                      value={contactForm.message}
                      onChange={handleInputChange}
                      required
                      placeholder="Povestește-ne despre visurile tale de călătorie spațială..."
                      rows={5}
                    />
                  </div>
                  <button type="submit" className="btn-primary" style={{ width: '100%' }} disabled={isSubmittingContact}>
                    {isSubmittingContact ? 'Se Trimite...' : 'Trimite Mesajul'}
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