import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { faqs } from '../data/products';
import {
  MessageSquare, Send, ChevronDown, ChevronUp, HelpCircle,
  Mail, Phone, MapPin, Clock, Headphones,
} from 'lucide-react';

export default function SupportPage() {
  const { state, toast } = useApp();
  const [openFAQ, setOpenFAQ] = useState(null);
  const [contactForm, setContactForm] = useState({ name: state.user?.name || '', email: state.user?.email || '', subject: '', message: '' });
  const [chatOpen, setChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState([
    { from: 'bot', text: 'Hello! 👋 Welcome to LocalMart Support. How can I help you today?', time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) },
  ]);
  const [chatInput, setChatInput] = useState('');

  const handleContact = (e) => {
    e.preventDefault();
    if (!contactForm.name || !contactForm.email || !contactForm.subject || !contactForm.message) {
      toast('Please fill all fields', 'error');
      return;
    }
    toast('Message sent! We\'ll get back to you within 24 hours.', 'success');
    setContactForm({ ...contactForm, subject: '', message: '' });
  };

  const handleChat = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const newMsg = { from: 'user', text: chatInput.trim(), time };
    setChatMessages(prev => [...prev, newMsg]);
    setChatInput('');

    setTimeout(() => {
      const responses = [
        'Thank you for reaching out! Our team is currently reviewing your query.',
        'I understand your concern. Let me connect you with our support specialist.',
        'For order-related queries, you can track your order from the "My Orders" section.',
        'Our return policy allows hassle-free returns within 7 days of delivery.',
        'You can reach us at support@localmart.in for detailed assistance.',
        'Is there anything else I can help you with?',
      ];
      const botReply = {
        from: 'bot',
        text: responses[Math.floor(Math.random() * responses.length)],
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setChatMessages(prev => [...prev, botReply]);
    }, 1000);
  };

  return (
    <div className="support-page">
      <div className="container">
        <div className="support-hero" style={{ paddingTop: '100px', textAlign: 'center', marginBottom: '48px' }}>
          <span className="section-tag"><Headphones size={14} /> Customer Support</span>
          <h1 className="section-title">How Can We Help?</h1>
          <p className="section-sub" style={{ margin: '12px auto 0' }}>Find answers in our FAQ or reach out to our friendly support team.</p>
        </div>

        <div className="support-layout">
          {/* FAQ */}
          <div className="support-section">
            <h2 style={{ fontSize: '22px', fontWeight: 700, marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <HelpCircle size={22} /> Frequently Asked Questions
            </h2>
            <div className="faq-list">
              {faqs.map((faq, i) => (
                <div key={i} className={`faq-item card${openFAQ === i ? ' open' : ''}`}>
                  <button className="faq-question" onClick={() => setOpenFAQ(openFAQ === i ? null : i)} id={`faq-${i}`}>
                    <span>{faq.q}</span>
                    {openFAQ === i ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                  </button>
                  {openFAQ === i && (
                    <div className="faq-answer">
                      <p>{faq.a}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Contact Form */}
          <div className="support-section">
            <h2 style={{ fontSize: '22px', fontWeight: 700, marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <MessageSquare size={22} /> Contact Us
            </h2>
            <form className="contact-form card" onSubmit={handleContact} style={{ padding: '28px' }}>
              <div className="form-grid">
                <div className="input-group">
                  <label className="input-label">Your Name</label>
                  <input className="input" value={contactForm.name} onChange={e => setContactForm({ ...contactForm, name: e.target.value })} id="support-name" />
                </div>
                <div className="input-group">
                  <label className="input-label">Email</label>
                  <input className="input" type="email" value={contactForm.email} onChange={e => setContactForm({ ...contactForm, email: e.target.value })} id="support-email" />
                </div>
              </div>
              <div className="input-group" style={{ marginTop: '14px' }}>
                <label className="input-label">Subject</label>
                <input className="input" value={contactForm.subject} onChange={e => setContactForm({ ...contactForm, subject: e.target.value })} placeholder="e.g., Order issue, product query..." id="support-subject" />
              </div>
              <div className="input-group" style={{ marginTop: '14px' }}>
                <label className="input-label">Message</label>
                <textarea className="input" rows="4" value={contactForm.message} onChange={e => setContactForm({ ...contactForm, message: e.target.value })} placeholder="Describe your issue in detail..." id="support-message" style={{ resize: 'vertical' }} />
              </div>
              <button type="submit" className="btn btn-primary" style={{ marginTop: '16px' }} id="support-submit"><Send size={14} /> Send Message</button>
            </form>

            {/* Contact Info Cards */}
            <div className="contact-info-grid" style={{ marginTop: '24px' }}>
              <div className="contact-info-card card">
                <Mail size={20} color="var(--primary-light)" />
                <div><p className="ci-label">Email</p><p className="ci-value">support@localmart.in</p></div>
              </div>
              <div className="contact-info-card card">
                <Phone size={20} color="var(--primary-light)" />
                <div><p className="ci-label">Phone</p><p className="ci-value">+91 98765 43210</p></div>
              </div>
              <div className="contact-info-card card">
                <Clock size={20} color="var(--primary-light)" />
                <div><p className="ci-label">Hours</p><p className="ci-value">Mon-Sat, 9AM-6PM</p></div>
              </div>
              <div className="contact-info-card card">
                <MapPin size={20} color="var(--primary-light)" />
                <div><p className="ci-label">Location</p><p className="ci-value">Bengaluru, India</p></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Chat Widget */}
      <div className={`chat-widget${chatOpen ? ' open' : ''}`}>
        {chatOpen && (
          <div className="chat-window">
            <div className="chat-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div className="chat-avatar">🤖</div>
                <div><p style={{ fontWeight: 700, fontSize: '14px' }}>LocalMart Support</p><p style={{ fontSize: '11px', color: 'var(--accent)' }}>● Online</p></div>
              </div>
              <button className="btn btn-ghost btn-icon btn-sm" onClick={() => setChatOpen(false)} id="close-chat" style={{ color: '#fff' }}>✕</button>
            </div>
            <div className="chat-messages">
              {chatMessages.map((msg, i) => (
                <div key={i} className={`chat-msg${msg.from === 'user' ? ' user' : ' bot'}`}>
                  <p className="chat-msg-text">{msg.text}</p>
                  <span className="chat-msg-time">{msg.time}</span>
                </div>
              ))}
            </div>
            <form className="chat-input-area" onSubmit={handleChat}>
              <input className="chat-input" placeholder="Type a message..." value={chatInput} onChange={e => setChatInput(e.target.value)} id="chat-input" />
              <button type="submit" className="btn btn-primary btn-icon btn-sm" id="chat-send"><Send size={14} /></button>
            </form>
          </div>
        )}
        <button className="chat-fab" onClick={() => setChatOpen(o => !o)} id="chat-fab">{chatOpen ? '✕' : <MessageSquare size={22} />}</button>
      </div>

      <style>{`
        .support-page { padding-bottom: 40px; }
        .support-layout { display: grid; grid-template-columns: 1fr 1fr; gap: 48px; }
        .faq-list { display: flex; flex-direction: column; gap: 10px; }
        .faq-item { overflow: hidden; }
        .faq-question {
          display: flex; justify-content: space-between; align-items: center; gap: 12px;
          width: 100%; padding: 18px 20px; background: none; color: var(--text-primary);
          font-size: 15px; font-weight: 600; text-align: left; cursor: pointer;
        }
        .faq-answer { padding: 0 20px 18px; }
        .faq-answer p { color: var(--text-secondary); line-height: 1.7; font-size: 14px; }
        .form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
        .contact-info-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
        .contact-info-card { padding: 16px; display: flex; align-items: center; gap: 12px; }
        .ci-label { font-size: 11px; color: var(--text-muted); text-transform: uppercase; font-weight: 600; letter-spacing: 0.05em; }
        .ci-value { font-size: 14px; font-weight: 600; margin-top: 2px; }
        /* Chat Widget */
        .chat-widget { position: fixed; bottom: 24px; right: 24px; z-index: 950; }
        .chat-fab {
          width: 56px; height: 56px; border-radius: 50%;
          background: linear-gradient(135deg, var(--primary), var(--primary-dark));
          color: #fff; display: flex; align-items: center; justify-content: center;
          box-shadow: 0 6px 24px rgba(108,99,255,0.5); cursor: pointer; border: none;
          font-size: 18px; transition: transform 0.3s; position: absolute; bottom: 0; right: 0;
        }
        .chat-fab:hover { transform: scale(1.1); }
        .chat-window {
          position: absolute; bottom: 70px; right: 0; width: 360px;
          background: var(--bg-card); border: 1px solid var(--border); border-radius: var(--radius);
          display: flex; flex-direction: column; overflow: hidden;
          box-shadow: var(--shadow-card); animation: scaleIn 0.2s ease;
          height: 460px;
        }
        .chat-header {
          background: linear-gradient(135deg, var(--primary), var(--primary-dark));
          padding: 14px 16px; display: flex; justify-content: space-between; align-items: center; color: #fff;
        }
        .chat-avatar { width: 36px; height: 36px; background: rgba(255,255,255,0.2); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 18px; }
        .chat-messages { flex: 1; overflow-y: auto; padding: 16px; display: flex; flex-direction: column; gap: 10px; }
        .chat-msg { max-width: 80%; padding: 10px 14px; border-radius: 16px; font-size: 14px; line-height: 1.5; }
        .chat-msg.bot { background: var(--bg-glass); border: 1px solid var(--border); border-bottom-left-radius: 4px; align-self: flex-start; }
        .chat-msg.user { background: rgba(108,99,255,0.2); border: 1px solid rgba(108,99,255,0.3); border-bottom-right-radius: 4px; align-self: flex-end; }
        .chat-msg-text { color: var(--text-primary); }
        .chat-msg-time { font-size: 10px; color: var(--text-muted); margin-top: 4px; display: block; }
        .chat-input-area { display: flex; gap: 8px; padding: 12px; border-top: 1px solid var(--border); }
        .chat-input { flex: 1; background: var(--bg-glass); border: 1px solid var(--border); border-radius: 100px; padding: 10px 16px; color: var(--text-primary); font-size: 14px; }
        .chat-input::placeholder { color: var(--text-muted); }
        @media (max-width: 900px) {
          .support-layout { grid-template-columns: 1fr; }
          .chat-window { width: calc(100vw - 48px); right: -12px; }
        }
        @media (max-width: 600px) {
          .form-grid { grid-template-columns: 1fr; }
          .contact-info-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  );
}
