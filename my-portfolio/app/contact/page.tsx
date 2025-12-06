"use client";
import "../styles/contact.css";
import emailjs from "@emailjs/browser";
import { useState, useRef } from "react";

export default function ContactPage() {
  const formRef = useRef<HTMLFormElement>(null);
  const [popupVisible, setPopupVisible] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;

    setLoading(true);

    emailjs
      .sendForm(
        "service_a6s693t",       // Your Gmail Service ID
        "template_m5qptr7",      // Your Template ID
        formRef.current,
        "2VbPi9ey0yHfK0o5F"     // Your Public Key
      )
      .then(
        () => {
          setPopupVisible(true);
          formRef.current?.reset();
          setTimeout(() => setPopupVisible(false), 3000);
          setLoading(false);
        },
        (error) => {
          alert("Failed to send message: " + error.text);
          setLoading(false);
        }
      );
  };

  return (
    <section className="contact-section">
      <h1 className="contact-heading">Contact Me</h1>

      <div className="contact-container">

        {/* Contact Info */}
        <div className="contact-info">
          <h2>Let's Talk 👋</h2>
          <p>
            Feel free to reach out for collaborations, project ideas, or
            opportunities. I’ll get back to you as soon as possible!
          </p>
          <ul>
            <li><strong>Email:</strong> aanandmkatti@gmail.com</li>
            <li><strong>Phone:</strong> <a href="tel:+919972868490">+91-9972868490 </a></li>
            <li><strong>Location:</strong> Bengaluru,Karnataka,India</li>
          </ul>
          <div className="social-links">
            <a href="https://github.com/anandkatti2024" target="_blank">GitHub</a>
            <a href="https://www.linkedin.com/in/anand-katti-875489286/" target="_blank">LinkedIn</a>
          </div>
        </div>

        {/* Contact Form */}
        <form ref={formRef} onSubmit={handleSubmit} className="contact-form">
          {/* Side-by-side Name & Email */}
          <div className="form-row">
            <div className="input-box">
              <input type="text" name="user_name" required />
              <label>Name</label>
            </div>
            <div className="input-box">
              <input type="email" name="user_email" required />
              <label>Email</label>
            </div>
          </div>

          {/* Message Field */}
          <div className="input-box">
            <textarea name="message" required rows={5}></textarea>
            <label>Message</label>
          </div>

          <button type="submit" className="contact-btn" disabled={loading}>
            {loading ? "Sending..." : "Send Message"}
          </button>
        </form>

      </div>

      {/* Popup */}
      {popupVisible && (
        <div className="popup">
          <div className="popup-box">
            <h3>Message Sent ✔</h3>
            <p>Thank you! I will get back to you soon.</p>
          </div>
        </div>
      )}
    </section>
  );
}
