"use client";

import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";

const BackgroundPaws = () => (
  <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, zIndex: 0, pointerEvents: 'none' }}>
    <div className="paw-bg paw-1"><img src="/Vector (1).png" alt="" width="45" height="45" /></div>
    <div className="paw-bg paw-2"><img src="/Vector.png" alt="" width="35" height="35" /></div>
    <div className="paw-bg paw-3"><img src="/Vector (1).png" alt="" width="55" height="55" /></div>
    <div className="paw-bg paw-4"><img src="/Vector.png" alt="" width="45" height="45" /></div>
    <div className="paw-bg paw-5"><img src="/Vector.png" alt="" width="30" height="30" /></div>
    <div className="paw-bg paw-6"><img src="/Vector (1).png" alt="" width="50" height="50" /></div>
    <div className="paw-bg paw-7"><img src="/Vector (1).png" alt="" width="40" height="40" /></div>
    <div className="paw-bg paw-8"><img src="/Vector.png" alt="" width="60" height="60" /></div>
    <div className="paw-bg paw-9"><img src="/Vector (1).png" alt="" width="45" height="45" /></div>
  </div>
);

export default function LoginPage() {
  const router = useRouter();
  const [step, setStep] = useState('phone');
  const [otp, setOtp] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const isValidPhone = phoneNumber.length >= 10;

  return (
    <div className="auth-container">
      {/* Left Side */}
      <div className="auth-left">
        <div className="hero-content" style={{ width: "100%", flex: 1, display: "flex", justifyContent: "center", alignItems: "center", position: "relative", zIndex: 10 }}>
          <BackgroundPaws />
          <img
            src="/hero.png"
            alt="Petoty Hero"
            style={{ width: "100%", height: "100%", maxHeight: "80vh", objectFit: "contain", objectPosition: "center", zIndex: 5, marginTop: "5%" }}
          />
        </div>

        <div className="bottom-content" style={{ position: "relative", zIndex: 1 }}>
          <BackgroundPaws />
          <h2 className="floating-element">What We Offer</h2>
          <p>
            Everything your pet needs—care,<br />
            comfort, and quality, all in one place
          </p>
        </div>

        <div className="offer-cards-section" style={{ position: "relative", zIndex: 1 }}>
          <BackgroundPaws />
          <img
            src="/how we are.png"
            alt="What We Offer"
            style={{ width: "100%", height: "auto", maxWidth: "900px", margin: "-1rem auto 0 auto", display: "block", zIndex: 10, position: "relative" }}
          />
        </div>

        {/* How We Care Section */}
        <div className="care-section" style={{ position: "relative" }}>
          <BackgroundPaws />
          <h2 className="floating-element" style={{ marginBottom: "-4rem", position: "relative", zIndex: 20 }}>How We Care</h2>
          <img
            src="/how we care .png"
            alt="How We Care"
            style={{ width: "100%", height: "auto", maxWidth: "900px", margin: "-6rem auto 0 auto", display: "block", zIndex: 10, position: "relative" }}
          />
        </div>

        {/* What We're All About Section */}
        <div className="about-section" style={{ position: "relative", marginTop: "-12rem" }}>
          <BackgroundPaws />
          <h2 className="floating-element" style={{ fontSize: "2.5rem", fontWeight: "bold", marginBottom: "3rem" }}>What We&apos;re All About</h2>
          <div className="about-cards-container">
            <div className="about-card ac-1">
              <h3 className="serif-title">Care for Dogs</h3>
              <ul className="custom-bullets">
                <li>Love, care, and comfort.</li>
                <li>Happy, healthy, active dogs.</li>
                <li>Trusted services, quality products.</li>
                <li>Better life for every dog.</li>
              </ul>
              <div className="card-illustration">
                <img src="/illustration1.png" alt="Dog Care" style={{ width: "115%", height: "auto", marginLeft: "-7.5%", objectFit: "contain", maxHeight: "250px" }} />
              </div>
              <img src="/shopnow.png" alt="Shop now" style={{ position: "relative", zIndex: 10, margin: "-3rem auto 0 auto", width: "100%", height: "auto", maxWidth: "200px", cursor: "pointer", display: "block" }} />
            </div>

            <div className="about-card ac-2">
              <h3 className="serif-title">Care for Cats</h3>
              <ul className="custom-bullets">
                <li>Gentle care, pure comfort.</li>
                <li>Calm, happy, healthy cats.</li>
                <li>Thoughtful services, safe products.</li>
                <li>A better life for every cat.</li>
              </ul>
              <div className="card-illustration">
                <img src="/illustration2.png" alt="Cat Care" style={{ width: "115%", height: "auto", marginLeft: "-7.5%", objectFit: "contain", maxHeight: "250px" }} />
              </div>
              <img src="/shopnow.png" alt="Shop now" style={{ position: "relative", zIndex: 10, margin: "-3rem auto 0 auto", width: "100%", height: "auto", maxWidth: "200px", cursor: "pointer", display: "block" }} />
            </div>

            <div className="about-card ac-3">
              <h3 className="serif-title" style={{ color: "#750E4A" }}>Pet Parents</h3>
              <ul className="custom-bullets">
                <li>Trusted care, happy customers.</li>
                <li>Seamless service, easy experience.</li>
                <li>Quality you can trust.</li>
                <li>Care that feels personal.</li>
              </ul>
              <div className="card-illustration">
                <img src="/illustartion3.png" alt="Pet Parents" style={{ width: "115%", height: "auto", marginLeft: "-7.5%", objectFit: "contain", maxHeight: "250px" }} />
              </div>
              <img src="/shopnow.png" alt="Shop now" style={{ position: "relative", zIndex: 10, margin: "-3rem auto 0 auto", width: "100%", height: "auto", maxWidth: "200px", cursor: "pointer", display: "block" }} />
            </div>
          </div>
        </div>

        {/* Testimonials Section */}
        <div className="testimonials-section" style={{ position: "relative" }}>
          <BackgroundPaws />
          <h2 className="floating-element" style={{ fontSize: "2.5rem", fontWeight: "bold", marginBottom: "3rem" }}>Testimonials</h2>
          <div className="testimonials-container" style={{ position: "relative", zIndex: 10 }}>
            <div className="testimonial-card">
              <div className="testimonial-image"></div>
              <div className="testimonial-stars">
                <span>★</span>
                <span>★</span>
                <span>★</span>
                <span>★</span>
                <span>★</span>
              </div>
              <h3 className="testimonial-heading">Heading</h3>
              <p className="testimonial-text">Where pet love meets comfort, trust, and thoughtful care for every pet and parent.</p>
              
              {/* Footer Icon matching the reference design */}
              <img 
                src="/footericon.png" 
                alt="Footer Badge" 
                style={{ position: "absolute", bottom: "-30px", left: "-30px", width: "120px", height: "auto", zIndex: 15 }} 
              />
            </div>

            <div className="testimonial-card">
              <div className="testimonial-image"></div>
              <div className="testimonial-stars">
                <span>★</span>
                <span>★</span>
                <span>★</span>
                <span>★</span>
                <span>★</span>
              </div>
              <h3 className="testimonial-heading">Heading</h3>
              <p className="testimonial-text">Where pet love meets comfort, trust, and thoughtful care for every pet and parent.</p>
            </div>

            <div className="testimonial-card">
              <div className="testimonial-image"></div>
              <div className="testimonial-stars">
                <span>★</span>
                <span>★</span>
                <span>★</span>
                <span>★</span>
                <span>★</span>
              </div>
              <h3 className="testimonial-heading">Heading</h3>
              <p className="testimonial-text">Where pet love meets comfort, trust, and thoughtful care for every pet and parent.</p>
            </div>
          </div>
          <div className="testimonials-dots">
            <span className="active"></span>
            <span></span>
            <span></span>
            <span></span>
            <span></span>
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      </div>

      {/* Right Side */}
      <div className="auth-right">
        <div className="auth-form-container">
          {step === 'phone' ? (
            <>
              <h3>Enter your phone number to get started</h3>

              <div className="phone-input-group">
                <div className="country-code">
                  <svg viewBox="0 0 24 24" className="country-flag" xmlns="http://www.w3.org/2000/svg">
                    {/* Simplistic India Flag svg */}
                    <rect width="24" height="8" fill="#FF9933" />
                    <rect y="8" width="24" height="8" fill="#FFFFFF" />
                    <rect y="16" width="24" height="8" fill="#138808" />
                    <circle cx="12" cy="12" r="3" fill="#000080" />
                  </svg>
                  <span>+91</span>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </div>
                <div className="phone-input-wrapper">
                  <svg className="phone-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                  </svg>
                  <input
                    type="tel"
                    pattern="[0-9]*"
                    maxLength={10}
                    className="phone-number-input"
                    placeholder="Enter your phone number"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, ''))}
                  />
                </div>
              </div>

              <label className="checkbox-group">
                <input type="checkbox" />
                <span>Remember this account</span>
              </label>

              <button
                className={`submit-btn ${isValidPhone ? 'active' : ''}`}
                disabled={!isValidPhone}
                onClick={() => { if (isValidPhone) setStep('otp'); }}
              >
                Send OTP
              </button>
            </>
          ) : (
            <>
              <h3 style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--text-dark)', marginBottom: '2.5rem', textAlign: 'center' }}>Enter Verification Code</h3>
              
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', width: '100%', marginBottom: '2rem' }}>
                <label style={{ fontSize: '1rem', fontWeight: 600, color: '#314259', marginBottom: '0.8rem' }}>Verification Code</label>
                <div className="phone-input-group" style={{ width: '100%' }}>
                  <div className="phone-input-wrapper" style={{ flex: 1, borderLeft: 'none', paddingLeft: '1rem' }}>
                    <input 
                      type="text" 
                      className="phone-number-input" 
                      placeholder="Enter verification code" 
                      value={otp}
                      onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                      maxLength={6}
                      style={{ paddingLeft: '0.5rem', letterSpacing: '2px' }}
                    />
                  </div>
                </div>
              </div>

              <button
                className={`submit-btn ${otp.length >= 4 ? 'active' : ''}`}
                disabled={otp.length < 4}
              >
                Verify & Sign In
              </button>
              
              <button 
                onClick={() => setStep('phone')} 
                style={{ background: 'none', border: 'none', color: '#636e72', marginTop: '1.5rem', cursor: 'pointer', fontSize: '0.9rem', textDecoration: 'underline' }}
              >
                Go Back
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
