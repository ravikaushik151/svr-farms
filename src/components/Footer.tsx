import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn, FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaWhatsapp } from 'react-icons/fa';
import Link from 'next/link';
import Image from 'next/image';
import ContactForm from '@/components/ContactForm';

export default function Footer() {
    return (
        <footer className="text-white mt-auto position-relative" style={{ backgroundColor: '#114934' }}>
            {/* Top Border Line */}
            <div className="w-100 bg-sanjeevani" style={{ height: '4px' }}></div>

            <div className="container py-5">
                <div className="row gy-5">
                    {/* Column 1: Brand & About */}
                    <div className="col-lg-4 col-md-12">
                        <div className="mb-4">
                            <div className="d-flex justify-content-md-start justify-content-center mb-1">
                                <Image 
                                    src="/LE_Web_Logo.png" 
                                    alt="SVR Farms - Little England Managed Farmland" 
                                    width={300} 
                                    height={80} 
                                    className="mb-0 img-fluid" 
                                    style={{ width: '300px', height: 'auto' }} 
                                />
                            </div>
                            <p className="text-white lh-lg text-md-start text-center px-1">
                                Premium Farm Land Developers dedicated to creating sustainable and beautiful living spaces. We blend nature with modern amenities to find your perfect managed farmland.
                            </p>
                            <div className="d-flex gap-3 mt-4 justify-content-md-start justify-content-center">
                                <a 
                                    href="https://www.facebook.com/" 
                                    target="_blank" 
                                    rel="noopener noreferrer" 
                                    aria-label="Visit SVR Farms on Facebook" 
                                    className="social-icon-btn d-flex align-items-center justify-content-center rounded-circle text-white bg-white bg-opacity-10" 
                                    style={{ width: '40px', height: '40px' }}
                                >
                                    <FaFacebookF size={16} />
                                </a>
                                <a 
                                    href="https://www.twitter.com" 
                                    target="_blank" 
                                    rel="noopener noreferrer" 
                                    aria-label="Visit SVR Farms on Twitter" 
                                    className="social-icon-btn d-flex align-items-center justify-content-center rounded-circle text-white bg-white bg-opacity-10" 
                                    style={{ width: '40px', height: '40px' }}
                                >
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        viewBox="0 0 448 512"
                                        width="16"
                                        height="16"
                                        className="text-white"
                                        fill="currentColor"
                                    >
                                        <path d="M357.2 48L427.8 48 273.6 224.2 455 464 313 464 201.7 318.6 74.5 464 3.8 464 168.7 275.5-5.2 48 140.4 48 240.9 180.9 357.2 48zM332.4 421.8l39.1 0-252.4-333.8-42 0 255.3 333.8z" />
                                    </svg>
                                </a>
                                <a 
                                    href="https://www.instagram.com/" 
                                    target="_blank" 
                                    rel="noopener noreferrer" 
                                    aria-label="Visit SVR Farms on Instagram" 
                                    className="social-icon-btn d-flex align-items-center justify-content-center rounded-circle text-white bg-white bg-opacity-10" 
                                    style={{ width: '40px', height: '40px' }}
                                >
                                    <FaInstagram size={16} />
                                </a>
                                <a 
                                    href="https://www.linkedin.com/" 
                                    target="_blank" 
                                    rel="noopener noreferrer" 
                                    aria-label="Visit SVR Farms on LinkedIn" 
                                    className="social-icon-btn d-flex align-items-center justify-content-center rounded-circle text-white bg-white bg-opacity-10" 
                                    style={{ width: '40px', height: '40px' }}
                                >
                                    <FaLinkedinIn size={16} />
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Column 2: Quick Links */}
                    <div className="col-lg-2 col-md-6 text-md-start text-center">
                        <h5 className="fw-bold mb-4">Quick Links</h5>
                        <ul className="list-unstyled footer-links">
                            <li className="mb-3">
                                <Link prefetch={false} href="/" className="text-white text-decoration-none d-flex align-items-center hover-sanjeevani transition-all justify-content-md-start justify-content-center">
                                    Home
                                </Link>
                            </li>
                            <li className="mb-3">
                                <Link prefetch={false} href="/about" className="text-white text-decoration-none d-flex align-items-center hover-sanjeevani transition-all justify-content-md-start justify-content-center">
                                    About Us
                                </Link>
                            </li>
                            <li className="mb-3">
                                <Link prefetch={false} href="/tamara" className="text-warning text-decoration-none d-flex align-items-center hover-sanjeevani transition-all justify-content-md-start justify-content-center fw-semibold">
                                    Tamara Valley ⭐
                                </Link>
                            </li>
                            <li className="mb-3">
                                <Link prefetch={false} href="/projects" className="text-white text-decoration-none d-flex align-items-center hover-sanjeevani transition-all justify-content-md-start justify-content-center">
                                    Projects
                                </Link>
                            </li>
                            <li className="mb-3">
                                <Link prefetch={false} href="/location-advantages" className="text-white text-decoration-none d-flex align-items-center hover-sanjeevani transition-all justify-content-md-start justify-content-center">
                                    Location Advantages
                                </Link>
                            </li>
                            <li className="mb-3">
                                <Link prefetch={false} href="/blogs" className="text-white text-decoration-none d-flex align-items-center hover-sanjeevani transition-all justify-content-md-start justify-content-center">
                                    Blogs
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Column 3: Utility Links */}
                    <div className="col-lg-2 col-md-6 text-md-start text-center">
                        <h5 className="fw-bold mb-4">Support</h5>
                        <ul className="list-unstyled footer-links text-md-start text-center">
                            <li className="mb-3">
                                <Link prefetch={false} href="/contact" className="text-white text-decoration-none d-flex align-items-center justify-content-md-start justify-content-center hover-sanjeevani transition-all">
                                    Contact Us
                                </Link>
                            </li>
                            <li className="mb-3">
                                <Link prefetch={false} href="/faq" className="text-white text-decoration-none d-flex align-items-center justify-content-md-start justify-content-center hover-sanjeevani transition-all">
                                    FAQ
                                </Link>
                            </li>
                            <li className="mb-3">
                                <Link prefetch={false} href="/testimonials" className="text-white text-decoration-none d-flex align-items-center justify-content-md-start justify-content-center hover-sanjeevani transition-all">
                                    Testimonials
                                </Link>
                            </li>
                            <li className="mb-3">
                                <Link prefetch={false} href="/careers" className="text-white text-decoration-none d-flex align-items-center justify-content-md-start justify-content-center hover-sanjeevani transition-all">
                                    Careers
                                </Link>
                            </li>
                            <li className="mb-3">
                                <Link prefetch={false} href="/privacy-policy" className="text-white text-decoration-none d-flex align-items-center justify-content-md-start justify-content-center hover-sanjeevani transition-all">
                                    Privacy Policy
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Column 4: Contact Info */}
                    <div className="col-lg-4 col-md-12 text-md-start text-center">
                        <h5 className="fw-bold mb-4">Get In Touch</h5>
                        <div className="d-flex mb-3">
                            <div className="text-sanjeevani md-md-3 me-2 mt-1"><FaMapMarkerAlt size={20} className="text-warm-white" /></div>
                            <p className="text-white mb-0">
                                509, Third Floor, 17th Main, 6th Cross Rd, 6th Block, Koramangala, Bengaluru, Karnataka – 560095
                            </p>
                        </div>
                        <div className="d-flex mb-3 justify-content-md-start justify-content-center">
                            <div className="text-sanjeevani md-md-3 me-2 mt-1"><FaPhoneAlt size={18} className="text-warm-white" /></div>
                            <div>
                                <p className="text-white mb-0"><a href="tel:+919686777793" className="text-white text-decoration-none">+91 96867 77793</a></p>
                            </div>
                        </div>
                        <div className="d-flex justify-content-md-start justify-content-center">
                            <div className="text-sanjeevani md-md-3 me-2 mt-1"><FaEnvelope size={18} className="text-warm-white" /></div>
                            <p className="text-white mb-0"><a href="mailto:info@littleenglandfarms.com" className="text-white text-decoration-none">info@littleenglandfarms.com</a></p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Copyright Area */}
            <div className="py-4 border-top border-secondary border-opacity-25" style={{ backgroundColor: '#03120d' }}>
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-md-12 text-center text-md-center">
                            <small className="text-white">
                                &copy; {new Date().getFullYear()} Little England. All Rights Reserved.
                                <span className="mx-2">|</span>
                                Digital Partner: <a href="https://www.imsolutions.co/" target="_blank" rel="noopener noreferrer" className="text-white fw-normal text-decoration-none hover-white">IM Solutions</a>
                            </small>
                        </div>
                    </div>
                </div>
            </div>

            {/* Floating Call & WhatsApp Buttons */}
            <div className="floating-action-cluster">
                {/* Call Button */}
                <a
                    href="tel:+919686777793"
                    className="d-flex align-items-center justify-content-center rounded-circle text-white floating-btn-call"
                    title="Call Us"
                >
                    <FaPhoneAlt size={19} />
                </a>

                {/* WhatsApp Button */}
                <a
                    href="https://wa.me/919686777793"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="d-flex align-items-center justify-content-center rounded-circle text-white floating-btn-whatsapp"
                    title="Chat on WhatsApp"
                >
                    <FaWhatsapp size={22} />
                </a>
            </div>

            {/* Enquire Now Button - Desktop Only to prevent mobile crowding */}
            <div 
                className="d-none d-lg-block"
                style={{
                    position: 'fixed',
                    right: '0',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    zIndex: 1000
                }}
            >
                <ContactForm
                    button={true}
                    popup={true}
                    triggerButtonClassName='enquire-now-btn'
                    formInputClass='py-2 mb-0 form-control'
                />
            </div>
        </footer>
    );
}
