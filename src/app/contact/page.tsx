'use client';

import React, { useState } from 'react';
import PageBanner from '@/components/PageBanner';
import { Container, Row, Col, Card, Form, Button, InputGroup } from 'react-bootstrap';
import {
    FaLeaf,
    FaUser,
    FaEnvelope,
    FaPhone,
    FaPen,
    FaPaperPlane,
    FaMapMarkerAlt,
    FaShieldAlt,
    FaUsers,
    FaSeedling,
    FaExternalLinkAlt
} from 'react-icons/fa';
import Link from 'next/link';
import { sendEnquiryEmail, getSiteThankYouUrl } from '@/lib/mailer';

export default function ContactPage() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        message: '',
    });
    const [agreed, setAgreed] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setSuccess(false);

        const digitsOnly = formData.phone.replace(/\D/g, '');
        if (!formData.name.trim()) return setError('Please enter your full name.');
        if (!formData.email.trim()) return setError('Please enter a valid email address.');
        if (digitsOnly.length < 10) return setError('Please enter a valid phone number.');
        if (!formData.message.trim()) return setError('Please enter your message.');
        if (!agreed) return setError('Please agree to the Privacy Policy.');

        const formattedPhone =
            digitsOnly.length === 10 ? `+91${digitsOnly}` : `+${digitsOnly}`;

        setLoading(true);
        try {
            await sendEnquiryEmail({
                name: formData.name,
                email: formData.email,
                phone: formattedPhone,
                message: formData.message,
                subject: 'Little England - Contact Us',
            });
            setSuccess(true);
            setFormData({ name: '', email: '', phone: '', message: '' });
            setAgreed(false);
            setTimeout(() => {
                window.location.href = getSiteThankYouUrl();
            }, 1500);
        } catch {
            setError('Failed to send message. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <PageBanner title="Find Your Ideal Farmland for Sale Near Bangalore" backgroundImage="/banner/Contact us_Banner.webp" breadcrumbCurrent="Contact Us" />


            <div
                className="py-5 position-relative"
                style={{
                    backgroundImage: 'linear-gradient(to right, #fcfbf7 40%, rgba(255, 255, 255, 0.2) 100%), url("/Home_page.webp")',
                    backgroundSize: 'cover',
                    backgroundPosition: 'right center',
                    backgroundAttachment: 'scroll',
                    minHeight: '100vh'
                }}
            >
                {/* Subtle floating leaves on the left edge */}
                <div
                    className="position-absolute d-none d-lg-block"
                    style={{ left: '-30px', top: '12%', opacity: 0.15, pointerEvents: 'none' }}
                >
                    <FaLeaf size={110} style={{ color: '#114934' }} />
                </div>

                <Container className="py-lg-5 position-relative" style={{ marginTop: '80px' }}>


                    {/* 1. Top Title Header */}
                    <div className="text-center mb-4 mb-md-5 section-header-wrap">
                        <div className="d-flex justify-content-center align-items-center section-subtitle-wrap gap-2 mb-2">
                            <span style={{ width: '40px', height: '1px', backgroundColor: '#c5a059' }}></span>
                            <h6 className="section-subheading mb-0">
                                We'd love to hear from you
                            </h6>
                            <span style={{ width: '40px', height: '1px', backgroundColor: '#c5a059' }}></span>
                        </div>

                        <h2 className="section-heading mb-2 text-sanjeevani">
                            Get in Touch
                        </h2>

                        <div className="section-divider-bar mx-auto"></div>

                        <p className="text-muted max-w-xl mx-auto mb-1" style={{ fontSize: '0.98rem' }}>
                            Have questions or need more information?
                        </p>
                        <p className="fw-semibold mb-0" style={{ color: '#114934', fontSize: '1.02rem' }}>
                            We're here to help you build your dream, naturally.
                        </p>
                    </div>

                    {/* 2. Main Two Column Section Grid */}
                    <Row className="gy-4 align-items-stretch mb-5">

                        {/* Left: Send us a message Card */}
                        <Col lg={7}>
                            <Card
                                className="border-0 shadow-sm p-4 p-md-5 rounded-4 h-100 bg-white"
                                style={{ boxShadow: '0 10px 30px rgba(0, 0, 0, 0.04)' }}
                            >
                                <Card.Body className="p-0">
                                    {/* Header with gold outline */}
                                    <div className="d-flex align-items-center gap-3 mb-4">
                                        <div
                                            className="rounded-3 d-flex align-items-center justify-content-center text-white"
                                            style={{
                                                width: '48px',
                                                height: '48px',
                                                backgroundColor: '#114934',
                                                borderRadius: '12px'
                                            }}
                                        >
                                            <FaEnvelope size={20} style={{ color: '#c5a059' }} />
                                        </div>
                                        <div>
                                            <h3
                                                className="fw-bold mb-0 text-dark"
                                                style={{ fontFamily: '"Playfair Display", "Georgia", serif', fontSize: '1.5rem' }}
                                            >
                                                Send us a message
                                            </h3>
                                            <p className="text-muted small mb-0 mt-1">Fill in the details and our team will get back to you soon.</p>
                                        </div>
                                    </div>

                                    <div className="bg-sanjeevani mb-4" style={{ width: '40px', height: '2px', backgroundColor: '#c5a059' }}></div>

                                    {/* Form Fields */}
                                    <Form onSubmit={handleSubmit} className="contact-page-form">
                                        {error && (
                                            <div className="alert alert-danger py-2 small mb-3" role="alert">
                                                {error}
                                            </div>
                                        )}
                                        {success && (
                                            <div className="alert alert-success py-2 small mb-3" role="alert">
                                                Thank you for reaching out! Your message has been sent successfully.
                                            </div>
                                        )}
                                        <Row className="g-3 mb-3">
                                            <Col md={6}>
                                                <InputGroup className="contact-input-group rounded-3 overflow-hidden">
                                                    <InputGroup.Text 
                                                        className="bg-white border-end-0 text-muted px-3"
                                                        style={{ minHeight: '48px' }}
                                                    >
                                                        <FaUser size={14} style={{ color: '#adb5bd' }} />
                                                    </InputGroup.Text>
                                                    <Form.Control
                                                        type="text"
                                                        placeholder="Full Name"
                                                        value={formData.name}
                                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                                        className="border-start-0 py-2 ps-1"
                                                        style={{ fontSize: '0.9rem', minHeight: '48px' }}
                                                        disabled={loading}
                                                        required
                                                    />
                                                </InputGroup>
                                            </Col>
                                            <Col md={6}>
                                                <InputGroup className="contact-input-group rounded-3 overflow-hidden">
                                                    <InputGroup.Text 
                                                        className="bg-white border-end-0 text-muted px-3"
                                                        style={{ minHeight: '48px' }}
                                                    >
                                                        <FaEnvelope size={14} style={{ color: '#adb5bd' }} />
                                                    </InputGroup.Text>
                                                    <Form.Control
                                                        type="email"
                                                        placeholder="Email Address"
                                                        value={formData.email}
                                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                                        className="border-start-0 py-2 ps-1"
                                                        style={{ fontSize: '0.9rem', minHeight: '48px' }}
                                                        disabled={loading}
                                                        required
                                                    />
                                                </InputGroup>
                                            </Col>
                                        </Row>

                                        {/* Phone Number Field */}
                                        <Form.Group className="mb-3">
                                            <InputGroup className="contact-input-group rounded-3 overflow-hidden">
                                                <InputGroup.Text 
                                                    className="bg-white border-end-0 px-3 d-flex align-items-center gap-1"
                                                    style={{ minHeight: '48px', color: '#495057', fontSize: '0.9rem' }}
                                                >
                                                    <span>🇮🇳</span>
                                                    <span className="fw-medium">+91</span>
                                                </InputGroup.Text>
                                                <Form.Control
                                                    type="tel"
                                                    placeholder="Phone Number"
                                                    value={formData.phone}
                                                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                                    className="border-start-0 py-2 ps-1"
                                                    style={{ fontSize: '0.9rem', minHeight: '48px' }}
                                                    disabled={loading}
                                                    required
                                                />
                                            </InputGroup>
                                        </Form.Group>

                                        {/* Message Textarea */}
                                        <Form.Group className="mb-4">
                                            <InputGroup className="contact-input-group rounded-3 overflow-hidden align-items-stretch">
                                                <InputGroup.Text 
                                                    className="bg-white border-end-0 text-muted px-3 align-items-start pt-3"
                                                >
                                                    <FaPen size={14} style={{ color: '#adb5bd' }} />
                                                </InputGroup.Text>
                                                <Form.Control
                                                    as="textarea"
                                                    rows={5}
                                                    placeholder="Your Message"
                                                    value={formData.message}
                                                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                                    className="border-start-0 py-2 ps-1"
                                                    style={{ fontSize: '0.9rem' }}
                                                    disabled={loading}
                                                    required
                                                />
                                            </InputGroup>
                                        </Form.Group>

                                        {/* Consent Checkbox */}
                                        <Form.Group className="mb-4 text-start">
                                            <Form.Check
                                                type="checkbox"
                                                id="privacy-checkbox"
                                                checked={agreed}
                                                onChange={(e) => setAgreed(e.target.checked)}
                                                disabled={loading}
                                                label={
                                                    <span className="small text-muted">
                                                        I agree to the <Link href="/privacy-policy" className="text-dark text-decoration-underline fw-medium">Privacy Policy</Link>
                                                    </span>
                                                }
                                                className="custom-checkbox"
                                            />
                                        </Form.Group>

                                        {/* Submit Button */}
                                        <Button
                                            type="submit"
                                            disabled={loading}
                                            className="w-100 py-3 text-white rounded-3 d-flex align-items-center justify-content-center gap-2 shadow-sm"
                                            style={{
                                                backgroundColor: '#114934',
                                                border: 'none',
                                                fontWeight: 'bold',
                                                letterSpacing: '1px',
                                                fontSize: '0.85rem'
                                            }}
                                        >
                                            <FaPaperPlane size={14} style={{ color: '#c5a059' }} />
                                            <span>{loading ? 'SENDING...' : 'SEND MESSAGE'}</span>
                                        </Button>
                                    </Form>
                                </Card.Body>
                            </Card>
                        </Col>

                        {/* Right: Contact Information Card with Map */}
                        <Col lg={5}>
                            <Card
                                className="border-0 shadow-sm p-4 p-md-5 rounded-4 h-100 text-white"
                                style={{
                                    backgroundColor: '#114934', // Dark green card background
                                    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.04)'
                                }}
                            >
                                <Card.Body className="p-0 d-flex flex-column h-100">
                                    {/* Header with gold circle leaf */}
                                    <div className="d-flex align-items-center gap-3 mb-4">
                                        <div
                                            className="rounded-circle d-flex align-items-center justify-content-center text-white"
                                            style={{
                                                width: '42px',
                                                height: '42px',
                                                backgroundColor: 'rgba(255,255,255,0.08)',
                                                border: '1.5px solid #c5a059',
                                                color: '#c5a059',
                                                minWidth: '42px'
                                            }}
                                        >
                                            <FaLeaf size={16} />
                                        </div>
                                        <h3
                                            className="fw-bold mb-0 text-white"
                                            style={{ fontFamily: '"Playfair Display", "Georgia", serif', fontSize: '1.5rem' }}
                                        >
                                            Contact Information
                                        </h3>
                                    </div>

                                    <div style={{ height: '1.5px', backgroundColor: 'rgba(197, 160, 89, 0.2)', marginBottom: '30px' }}></div>

                                    {/* Information Items */}
                                    <div className="d-flex flex-column gap-4 mb-4">
                                        {/* Location Info */}
                                        <div className="d-flex align-items-start gap-3">
                                            <div className="p-2 rounded-circle bg-white bg-opacity-10 text-white d-flex align-items-center justify-content-center mt-1" style={{ width: '36px', height: '36px', minWidth: '36px', border: '1px solid rgba(197, 160, 89, 0.3)', color: '#c5a059' }}>
                                                <FaMapMarkerAlt size={16} />
                                            </div>
                                            <div className="text-start">
                                                <h6 className="fw-bold mb-1" style={{ color: '#c5a059', fontSize: '0.88rem' }}>Our Location</h6>
                                                <p className="text-white-50 mb-0 small" style={{ lineHeight: '1.4' }}>
                                                    509, Third Floor, 17th Main, 6th Cross Rd, 6th Block, Koramangala, Bengaluru, Karnataka – 560095
                                                </p>
                                            </div>
                                        </div>

                                        {/* Phone Info */}
                                        <div className="d-flex align-items-start gap-3">
                                            <div className="p-2 rounded-circle bg-white bg-opacity-10 text-white d-flex align-items-center justify-content-center mt-1" style={{ width: '36px', height: '36px', minWidth: '36px', border: '1px solid rgba(197, 160, 89, 0.3)', color: '#c5a059' }}>
                                                <FaPhone size={16} />
                                            </div>
                                            <div className="text-start">
                                                <h6 className="fw-bold mb-1" style={{ color: '#c5a059', fontSize: '0.88rem' }}>Call Us</h6>
                                                <p className="text-white-50 mb-0 small" style={{ lineHeight: '1.4' }}>
                                                    <a href="tel:+919686777793" className="text-decoration-none text-white-50">+91 96867 77793</a>
                                                </p>
                                            </div>
                                        </div>

                                        {/* Email Info */}
                                        <div className="d-flex align-items-start gap-3">
                                            <div className="p-2 rounded-circle bg-white bg-opacity-10 text-white d-flex align-items-center justify-content-center mt-1" style={{ width: '36px', height: '36px', minWidth: '36px', border: '1px solid rgba(197, 160, 89, 0.3)', color: '#c5a059' }}>
                                                <FaEnvelope size={16} />
                                            </div>
                                            <div className="text-start">
                                                <h6 className="fw-bold mb-1" style={{ color: '#c5a059', fontSize: '0.88rem' }}>Email Us</h6>
                                                <p className="text-white-50 mb-0 small">
                                                    <a href="mailto:info@littleenglandfarms.com" className="text-decoration-none text-white-50">info@littleenglandfarms.com</a>
                                                </p>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Map Iframe block */}
                                    <div
                                        className="position-relative mt-auto rounded-3 overflow-hidden shadow-sm"
                                        style={{ height: '230px', border: '1.5px solid rgba(197, 160, 89, 0.3)' }}
                                    >
                                        {/* Open in Maps Overlay button */}
                                        <a
                                            href="https://maps.google.com/?q=509,+17th+Main,+6th+Cross+Rd,+6th+Block,+Koramangala,+Bengaluru,+Karnataka+560095"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="position-absolute d-flex align-items-center gap-2 text-decoration-none shadow-sm z-3"
                                            style={{
                                                top: '15px',
                                                left: '15px',
                                                backgroundColor: '#ffffff',
                                                color: '#114934',
                                                borderRadius: '4px',
                                                padding: '6px 12px',
                                                fontSize: '0.72rem',
                                                fontWeight: 'bold',
                                                boxShadow: '0 2px 8px rgba(0,0,0,0.15)'
                                            }}
                                        >
                                            <span>Open in Maps</span>
                                            <FaExternalLinkAlt size={10} style={{ color: '#c5a059' }} />
                                        </a>

                                        <iframe
                                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.587823522204!2d77.6214154!3d12.9348425!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae144e578c7cf1%3A0xc07c5a03e1a68453!2s6th%20Block%2C%20Koramangala%2C%20Bengaluru%2C%20Karnataka%20560095!5e0!3m2!1sen!2sin!4v1710000000000!5m2!1sen!2sin"
                                            width="100%"
                                            height="100%"
                                            style={{ border: 0 }}
                                            allowFullScreen={true}
                                            loading="lazy"
                                            referrerPolicy="no-referrer-when-downgrade"
                                            className="z-1"
                                        />
                                    </div>
                                </Card.Body>
                            </Card>
                        </Col>
                    </Row>

                    {/* 3. Bottom Highlights Bar */}
                    <div
                        className="p-4 rounded-4 shadow-sm border mt-5"
                        style={{
                            backgroundColor: 'rgba(255, 255, 255, 0.95)',
                            borderColor: 'rgba(197, 160, 89, 0.25)',
                            boxShadow: '0 4px 15px rgba(0, 0, 0, 0.03)'
                        }}
                    >
                        <Row className="gy-4 text-start justify-content-center align-items-center">
                            <Col xs={12} sm={6} md={3} className="border-end-md px-4">
                                <div className="d-flex align-items-center">
                                    <div className="p-2 rounded-circle me-3 d-flex align-items-center justify-content-center" style={{ width: '45px', height: '45px', minWidth: '45px', backgroundColor: 'rgba(17, 73, 52, 0.08)', border: '1px solid rgba(17, 73, 52, 0.1)' }}>
                                        <FaLeaf size={20} style={{ color: '#114934' }} />
                                    </div>
                                    <div>
                                        <h6 className="fw-bold text-dark mb-1 small text-uppercase letter-spacing-1">Quick Response</h6>
                                        <p className="text-muted mb-0" style={{ fontSize: '0.72rem' }}>We respond within 24 hours.</p>
                                    </div>
                                </div>
                            </Col>

                            <Col xs={12} sm={6} md={3} className="border-end-md px-4">
                                <div className="d-flex align-items-center">
                                    <div className="p-2 rounded-circle me-3 d-flex align-items-center justify-content-center" style={{ width: '45px', height: '45px', minWidth: '45px', backgroundColor: 'rgba(17, 73, 52, 0.08)', border: '1px solid rgba(17, 73, 52, 0.1)' }}>
                                        <FaShieldAlt size={20} style={{ color: '#114934' }} />
                                    </div>
                                    <div>
                                        <h6 className="fw-bold text-dark mb-1 small text-uppercase letter-spacing-1">Trusted & Secure</h6>
                                        <p className="text-muted mb-0" style={{ fontSize: '0.72rem' }}>Your data is safe and protected.</p>
                                    </div>
                                </div>
                            </Col>

                            <Col xs={12} sm={6} md={3} className="border-end-md px-4">
                                <div className="d-flex align-items-center">
                                    <div className="p-2 rounded-circle me-3 d-flex align-items-center justify-content-center" style={{ width: '45px', height: '45px', minWidth: '45px', backgroundColor: 'rgba(17, 73, 52, 0.08)', border: '1px solid rgba(17, 73, 52, 0.1)' }}>
                                        <FaUsers size={20} style={{ color: '#114934' }} />
                                    </div>
                                    <div>
                                        <h6 className="fw-bold text-dark mb-1 small text-uppercase letter-spacing-1">Expert Support</h6>
                                        <p className="text-muted mb-0" style={{ fontSize: '0.72rem' }}>Guidance from our farming experts.</p>
                                    </div>
                                </div>
                            </Col>

                            <Col xs={12} sm={6} md={3} className="px-4">
                                <div className="d-flex align-items-center">
                                    <div className="p-2 rounded-circle me-3 d-flex align-items-center justify-content-center" style={{ width: '45px', height: '45px', minWidth: '45px', backgroundColor: 'rgba(17, 73, 52, 0.08)', border: '1px solid rgba(17, 73, 52, 0.1)' }}>
                                        <FaSeedling size={20} style={{ color: '#114934' }} />
                                    </div>
                                    <div>
                                        <h6 className="fw-bold text-dark mb-1 small text-uppercase letter-spacing-1">Naturally Committed</h6>
                                        <p className="text-muted mb-0" style={{ fontSize: '0.72rem' }}>Building eco-friendly communities.</p>
                                    </div>
                                </div>
                            </Col>
                        </Row>
                    </div>

                </Container>

                {/* Custom Responsive and Form styling rules */}
                <style jsx global>{`
                @media (min-width: 768px) {
                    .border-end-md {
                        border-right: 1.5px solid rgba(197, 160, 89, 0.25);
                    }
                }
                .contact-input-group {
                    border: 1px solid #dee2e6;
                    transition: border-color 0.2s ease, box-shadow 0.2s ease;
                }
                .contact-input-group:focus-within {
                    border-color: #114934;
                    box-shadow: 0 0 0 3px rgba(17, 73, 52, 0.12);
                }
                .contact-input-group .input-group-text,
                .contact-input-group .form-control {
                    border: none !important;
                    box-shadow: none !important;
                }
                .contact-input-group .input-group-text {
                    background-color: #ffffff !important;
                }
                .contact-input-group .form-control:focus {
                    background-color: #ffffff !important;
                    box-shadow: none !important;
                }
            `}</style>
            </div>
        </>
    );
}
