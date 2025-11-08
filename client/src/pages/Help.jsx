import React from 'react';

export default function Help() {
  return (
    <main className="container contact-page">
      <h1 className="page-title">Help Center</h1>
      <section className="card">
        <p className="page-subtitle">Find answers to common questions and get support for Food Bite services.</p>
        
        <div className="help-section">
          <h3>Frequently Asked Questions</h3>
          
          <div className="faq-item">
            <h4>How do I place an order?</h4>
            <p>Browse our menu, select the items you want, add them to your cart, and proceed to checkout. You'll receive a confirmation once your order is placed.</p>
          </div>
          
          <div className="faq-item">
            <h4>What payment methods do you accept?</h4>
            <p>We accept cash on delivery, credit/debit cards, and UPI payments.</p>
          </div>
          
          <div className="faq-item">
            <h4>How do I track my order?</h4>
            <p>You can track your order status in the "My Order" section after placing your order.</p>
          </div>
          
          <div className="faq-item">
            <h4>Can I modify or cancel my order?</h4>
            <p>You can modify or cancel your order within 5 minutes of placing it. After that, please contact our support team.</p>
          </div>
        </div>
        
        <div className="help-section">
          <h3>Need More Help?</h3>
          <div className="support-options">
            <div>
              <h4>Student Support</h4>
              <p>Our team is available to help:</p>
              <p>Name: Arshad, Vishal, Yogesh, Gautam</p>
              <p>Hours: 9:00 AM – 6:00 PM (Mon–Sat)</p>
            </div>
            
            <div>
              <h4>Contact Information</h4>
              <p>Email: <a href="mailto:deepakver07474@gmail.com">deepakver07474@gmail.com</a></p>
              <p>Phone: <a href="tel:+918360392335">+91 8360392335</a></p>
              <p>WhatsApp: <a href="https://wa.me/8360392335" target="_blank" rel="noreferrer">+91 8360392335</a></p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}