import { useState } from 'react';
import toast from 'react-hot-toast';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobile: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.id]: e.target.value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Paste your deployed Google Apps Script URL here!
    const scriptUrl = 'https://script.google.com/macros/s/AKfycbzPyZoW8box2lHvKozRhynchdXGaxKldb9Pc2SOOj3W-09fPmA2NKTm--UCKzkOQpCl/exec';

    if (!scriptUrl || scriptUrl.includes('YOUR_GOOGLE_SCRIPT_URL')) {
      toast.error("Please configure your Google Apps Script URL in Contact.tsx first!");
      setIsSubmitting(false);
      return;
    }

    try {
      await fetch(scriptUrl, {
        method: 'POST',
        mode: 'no-cors', // Avoids CORS redirection issues in the browser
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: new URLSearchParams(formData).toString()
      });

      toast.success("Inquiry sent successfully! Check your email for next steps.");
      setFormData({
        name: '',
        email: '',
        mobile: '',
        subject: '',
        message: ''
      });
    } catch (error) {
      toast.error("Something went wrong. Please try again.");
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="relative z-10 py-24 md:py-32 px-6 md:px-[48px] flex flex-col justify-center min-h-[80vh]">
      <div className="w-full max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start relative z-10">
        
        {/* Left Side */}
        <div className="flex flex-col space-y-8 lg:sticky lg:top-40">
          <div className="flex flex-col space-y-4">
            <h2 className="text-section-title text-black font-heading font-black uppercase">Get in touch</h2>
            <p className="text-body-text text-black font-medium max-w-md border-l-4 border-black pl-4">
              Currently open for opportunities and collaborations. I'm Buduru Sree Mohanesh, a designer focused on creating intuitive digital experiences.
            </p>
          </div>
          
          <div className="flex items-center space-x-6 pt-4">
            <div className="inline-flex items-center space-x-2 bg-neo-yellow px-4 py-2 border-2 border-black shadow-neo-sm font-bold">
              <div className="w-3 h-3 bg-green-500 border-2 border-black rounded-full animate-pulse"></div>
              <span className="font-body text-black text-[14px] uppercase tracking-wide">Available for work</span>
            </div>
            <div className="text-black font-bold text-[14px] flex items-center space-x-1 font-body bg-white border-2 border-black px-3 py-2 shadow-neo-sm">
              <span className="material-symbols-outlined text-[18px]">location_on</span>
              <span>Tirupati, AP</span>
            </div>
          </div>
          
          {/* Social Links */}
          <div className="flex space-x-4 pt-8 w-max">
            <a 
              className="w-12 h-12 flex items-center justify-center bg-white border-4 border-black text-black hover:-translate-y-1 hover:bg-neo-blue shadow-neo-md transition-all" 
              href="https://github.com/budurusreemohanesh-cmyk"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="material-symbols-outlined !text-2xl">code</span>
            </a>
            <a 
              className="w-12 h-12 flex items-center justify-center bg-white border-4 border-black text-black hover:-translate-y-1 hover:bg-neo-pink shadow-neo-md transition-all" 
              href="https://www.linkedin.com/in/budurusreemohanesh/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="material-symbols-outlined !text-2xl">work</span>
            </a>
            <a 
              className="w-12 h-12 flex items-center justify-center bg-white border-4 border-black text-black hover:-translate-y-1 hover:bg-neo-purple shadow-neo-md transition-all" 
              href="#home"
            >
              <span className="material-symbols-outlined !text-2xl">palette</span>
            </a>
            <a 
              className="w-12 h-12 flex items-center justify-center bg-white border-4 border-black text-black hover:-translate-y-1 hover:bg-neo-green shadow-neo-md transition-all" 
              href="#about"
            >
              <span className="material-symbols-outlined !text-2xl">chat_bubble</span>
            </a>
          </div>
        </div>
        
        {/* Right Side: Contact Form */}
        <div className="bg-neo-accent p-8 border-4 border-black shadow-neo-md relative overflow-hidden">
          <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
            <div className="space-y-2">
              <label className="font-heading font-black text-[14px] text-black uppercase block" htmlFor="name">Full Name</label>
              <input 
                className="w-full bg-white border-4 border-black rounded-none px-4 py-3 text-black placeholder:text-gray-400 focus:outline-none focus:ring-4 focus:ring-black/20 font-body font-bold transition-all" 
                id="name" 
                placeholder="JOHN DOE" 
                type="text"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
            
            <div className="space-y-2">
              <label className="font-heading font-black text-[14px] text-black uppercase block" htmlFor="email">Email Address</label>
              <input 
                className="w-full bg-white border-4 border-black rounded-none px-4 py-3 text-black placeholder:text-gray-400 focus:outline-none focus:ring-4 focus:ring-black/20 font-body font-bold transition-all" 
                id="email" 
                placeholder="JOHN@EXAMPLE.COM" 
                type="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="space-y-2">
              <label className="font-heading font-black text-[14px] text-black uppercase block" htmlFor="mobile">Mobile / WhatsApp Number</label>
              <input 
                className="w-full bg-white border-4 border-black rounded-none px-4 py-3 text-black placeholder:text-gray-400 focus:outline-none focus:ring-4 focus:ring-black/20 font-body font-bold transition-all" 
                id="mobile" 
                placeholder="+91 98765 43210" 
                type="tel"
                value={formData.mobile}
                onChange={handleChange}
                required
              />
            </div>
            
            <div className="space-y-2">
              <label className="font-heading font-black text-[14px] text-black uppercase block" htmlFor="subject">Subject</label>
              <input 
                className="w-full bg-white border-4 border-black rounded-none px-4 py-3 text-black placeholder:text-gray-400 focus:outline-none focus:ring-4 focus:ring-black/20 font-body font-bold transition-all" 
                id="subject" 
                placeholder="PROJECT INQUIRY" 
                type="text"
                value={formData.subject}
                onChange={handleChange}
                required
              />
            </div>
            
            <div className="space-y-2">
              <label className="font-heading font-black text-[14px] text-black uppercase block" htmlFor="message">Message</label>
              <textarea 
                className="w-full bg-white border-4 border-black rounded-none px-4 py-3 text-black placeholder:text-gray-400 focus:outline-none focus:ring-4 focus:ring-black/20 resize-none font-body font-bold transition-all" 
                id="message" 
                placeholder="TELL ME ABOUT YOUR PROJECT..." 
                rows={4}
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
            </div>
            
            <button 
              className={`w-full bg-neo-yellow border-4 border-black text-black font-heading font-black uppercase tracking-wider py-4 mt-4 flex items-center justify-center space-x-2 transition-all shadow-neo-sm ${
                isSubmitting 
                  ? 'opacity-70 cursor-not-allowed translate-y-0.5 shadow-none' 
                  : 'hover:-translate-y-1 hover:shadow-neo-md hover:bg-white active:translate-y-1 active:shadow-none'
              }`}
              type="submit"
              disabled={isSubmitting}
            >
              <span>{isSubmitting ? "Sending..." : "Send Message"}</span>
              {!isSubmitting && <span className="material-symbols-outlined text-[24px] font-bold">arrow_forward</span>}
            </button>
            <p className="text-[11px] font-black text-black/60 uppercase tracking-widest text-center mt-3 bg-white/40 border-2 border-black/10 py-1.5 px-3">
              ⚡ Yes, this actually works! You will get an email within a minute.
            </p>
          </form>
        </div>
        
      </div>
    </section>
  );
}
