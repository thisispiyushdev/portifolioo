import { useState } from 'react';
import { ArrowRight, QrCode, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export function Contact() {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    const text = `*New Project Inquiry*%0A%0A*Name:* ${formData.name}%0A*Email:* ${formData.email}%0A*Message:* ${formData.message}`;
    window.open(`https://wa.me/919266561487?text=${text}`, '_blank');
  };

  return (
    <section id="contact" className="w-full bg-[#EAE7E0] border-b border-border min-h-[500px]">
      <div className="container mx-auto max-w-[1400px]">
        <div className="grid grid-cols-1 md:grid-cols-2">
          
          {/* Left Column (Dynamic Content) */}
          <div className="p-8 lg:p-16 border-b md:border-b-0 md:border-r border-border flex flex-col justify-center">
            
            <AnimatePresence mode="wait">
              {!showForm ? (
                <motion.div 
                  key="text"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.3 }}
                >
                  <h2 className="text-sm font-bold uppercase tracking-widest text-primary mb-4">
                    Let's Create
                  </h2>
                  <h3 className="font-serif text-4xl lg:text-6xl text-accent uppercase leading-none mb-6">
                    Something Great
                  </h3>
                  <p className="text-primary text-sm max-w-sm mb-8 leading-relaxed">
                    Have a project in mind? Let's build something that makes an impact and drives real growth. Fill out the form and connect with me instantly on WhatsApp!
                  </p>
                  <button 
                    onClick={() => setShowForm(true)}
                    className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-primary hover:text-accent transition-colors pb-1 border-b border-primary hover:border-accent"
                  >
                    Get In Touch <ArrowRight className="w-4 h-4" />
                  </button>
                </motion.div>
              ) : (
                <motion.div 
                  key="form"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.3 }}
                  className="w-full max-w-md"
                >
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="font-serif text-2xl lg:text-3xl text-primary uppercase">Project Details</h3>
                    <button onClick={() => setShowForm(false)} className="text-gray-500 hover:text-accent transition-colors">
                      <X className="w-6 h-6" />
                    </button>
                  </div>
                  
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <input 
                        type="text" 
                        placeholder="Your Name" 
                        required 
                        className="w-full bg-transparent border-b border-primary/20 py-2 text-primary placeholder:text-primary/50 focus:outline-none focus:border-accent transition-colors text-sm"
                        onChange={e => setFormData({...formData, name: e.target.value})} 
                      />
                    </div>
                    <div>
                      <input 
                        type="email" 
                        placeholder="Your Email" 
                        required 
                        className="w-full bg-transparent border-b border-primary/20 py-2 text-primary placeholder:text-primary/50 focus:outline-none focus:border-accent transition-colors text-sm"
                        onChange={e => setFormData({...formData, email: e.target.value})} 
                      />
                    </div>
                    <div>
                      <textarea 
                        placeholder="Tell me about your project..." 
                        required 
                        rows="4" 
                        className="w-full bg-transparent border-b border-primary/20 py-2 text-primary placeholder:text-primary/50 focus:outline-none focus:border-accent transition-colors text-sm resize-none"
                        onChange={e => setFormData({...formData, message: e.target.value})}
                      ></textarea>
                    </div>
                    <button 
                      type="submit" 
                      className="w-full bg-primary text-background px-6 py-4 text-xs font-bold uppercase tracking-widest hover:bg-accent transition-colors flex justify-center items-center gap-2"
                    >
                      Send via WhatsApp <ArrowRight className="w-4 h-4" />
                    </button>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>

          </div>

          {/* Right Column (Detailed Contact) */}
          <div className="p-8 lg:p-16 flex flex-col justify-center bg-surface/30">
            <h3 className="font-serif text-2xl text-primary uppercase mb-8">Contact Details</h3>
            
            <div className="space-y-8">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-2">Location</p>
                <p className="text-sm font-medium text-primary max-w-[200px] leading-relaxed">
                  Mohan Garden, Nawada, Uttam Nagar, Delhi 110059
                </p>
              </div>
              
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-2">Email</p>
                <a href="mailto:varshatiwari0708@gmail.com" className="text-sm font-bold text-primary hover:text-accent transition-colors">
                  varshatiwari0708@gmail.com
                </a>
              </div>

              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-2">Phone / WhatsApp</p>
                <a href="https://wa.me/919266561487" className="text-sm font-bold text-primary hover:text-accent transition-colors">
                  +91 9266561487
                </a>
              </div>

              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-2">Socials</p>
                <a href="https://linkedin.com/in/iam-varsha-tiwari" target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm text-primary hover:text-accent transition-colors">
                  <span className="w-5 h-5 border border-primary rounded-full flex items-center justify-center text-[10px]">in</span>
                  LinkedIn
                </a>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
