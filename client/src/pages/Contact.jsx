import React, { useState } from 'react';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  function onSubmit(e) {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return alert('Please complete the form');
    alert('Thanks for your feedback!');
    setForm({ name: '', email: '', message: '' });
  }

  return (
    <main className="container contact-page">
      <h1 className="page-title">Contact</h1>
      <section className="card">
        <p className="page-subtitle">Reach out for partnerships, bulk orders, campus events, or any support.</p>
        <div className="contact-grid">
          <div>
            <h3>General Enquiries</h3>
    
            <p>Email: <a href="mailto:deepakver07474@gmail.com">deepakver07474@gmail.com</a></p>
            <p>Phone: <a href="tel:+918360392335">+91 8360392335</a></p>
            <p>WhatsApp: <a href="https://wa.me/8360392335" target="_blank" rel="noreferrer">+91 8360392335</a></p>
          </div>
  
          <div>
            <h3>Student Support</h3>
      Name: <a href="mailto:ashad">Arshad   </a>
           <a href="mailto:Vishal">Vishal   </a>
              <a href="mailto:Yogesh">Yogesh   </a>
              <a href="mailto:Gautam">Gautam   </a>
            <p> We are happy and Ready for Helping. </p>
            <p>Hours: 9:00 AM – 6:00 PM (Mon–Sat)</p>
          </div>
          <div>
            <h3>Social Platform</h3>
            <p>You Also Contact us on the given account.</p>
            <p>
              Instagram: <a href="https://instagram.com/" target="_blank" rel="noreferrer">deepak_verma.31</a><br/>
           
            </p>
          </div>
        </div>
      </section>

      <section className="card">
        <h2 className="section-title">Feedback</h2>
        <form className="form-grid" onSubmit={onSubmit} noValidate>
          <label>
            <span>Your Name</span>
            <input type="text" value={form.name} onChange={e=>setForm({...form, name: e.target.value})} required />
          </label>
          <label>
            <span>Email</span>
            <input type="email" value={form.email} onChange={e=>setForm({...form, email: e.target.value})} required />
          </label>
          <label className="full">
            <span>Message</span>
            <textarea rows="4" value={form.message} onChange={e=>setForm({...form, message: e.target.value})} required />
          </label>
          <div className="form-actions">
            <button className="btn btn-primary" type="submit">Send</button>
          </div>
        </form>
      </section>
    </main>
  );
}


