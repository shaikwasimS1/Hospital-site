import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import Nav from "../Components/Nav";
import Footer from "../Components/Footer";

const Contact = () => {
  const form = useRef();
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [message, setMessage] = useState("");

  const sendEmail = (e) => {
    e.preventDefault();
    setStatus("loading");
    setMessage("");

    emailjs
      .sendForm(
        "service_zp0ivdq",
        "template_394f4x8",
        form.current,
        "VKYxYZztD_0SuJOij"
      )
      .then(
        () => {
          setStatus("success");
          setMessage("Thank you! Your message has been sent successfully.");
          form.current.reset();
        },
        (error) => {
          console.error("EmailJS error:", error);
          setStatus("error");
          setMessage("Sorry, something went wrong. Please try again later.");
        }
      )
      .finally(() => {
        setTimeout(() => {
          setStatus("idle");
          setMessage("");
        }, 6000);
      });
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-100 via-indigo-100 to-purple-100 relative overflow-hidden">
      {/* Animated subtle background overlay */}
      <div className="absolute inset-0 opacity-30 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(99,102,241,0.15)_0%,transparent_50%)] animate-pulse-slow" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_70%,rgba(139,92,246,0.12)_0%,transparent_60%)] animate-pulse-slow delay-1000" />
      </div>

      <Nav />

      <div className="relative flex items-center justify-center px-5 py-16 md:py-24 min-h-[calc(100vh-80px)]">
        <div className="w-full max-w-lg z-10">
          {/* Card with entrance animation + hover lift */}
          <div
            className={`
              bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl p-8 md:p-10
              border border-white/40
              transform transition-all duration-700 ease-out
              opacity-0 translate-y-12 scale-95
              animate-contact-card
              ${status === "success" ? "ring-4 ring-green-400/40" : ""}
              ${status === "error"   ? "ring-4 ring-red-400/40"   : ""}
              hover:shadow-3xl hover:-translate-y-2
            `}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3 text-center tracking-tight">
              Get in Touch
            </h2>
            <p className="text-gray-600 text-center mb-10 text-lg">
              We'd love to hear from you
            </p>

            <form ref={form} onSubmit={sendEmail} className="space-y-7">
              {/* Name */}
              <div className="group animate-fade-in" style={{ animationDelay: "100ms" }}>
                <label htmlFor="user_name" className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  name="user_name"
                  id="user_name"
                  placeholder="John Doe"
                  required
                  className="
                    w-full px-5 py-4 rounded-2xl border border-gray-200
                    focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100/60
                    outline-none transition-all duration-300
                    bg-white/70 group-hover:shadow-sm
                  "
                />
              </div>

              {/* Email */}
              <div className="group animate-fade-in" style={{ animationDelay: "200ms" }}>
                <label htmlFor="user_email" className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  name="user_email"
                  id="user_email"
                  placeholder="you@example.com"
                  required
                  className="
                    w-full px-5 py-4 rounded-2xl border border-gray-200
                    focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100/60
                    outline-none transition-all duration-300
                    bg-white/70 group-hover:shadow-sm
                  "
                />
              </div>

              {/* Message */}
              <div className="group animate-fade-in" style={{ animationDelay: "300ms" }}>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                  Your Message
                </label>
                <textarea
                  name="message"
                  id="message"
                  placeholder="How can we help you today?"
                  required
                  rows={5}
                  className="
                    w-full px-5 py-4 rounded-2xl border border-gray-200
                    focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100/60
                    outline-none transition-all duration-300 resize-y min-h-[140px]
                    bg-white/70 group-hover:shadow-sm
                  "
                />
              </div>

              {/* Status */}
              {message && (
                <div
                  className={`
                    p-5 rounded-2xl text-center text-base font-medium
                    animate-fade-in shadow-sm
                    ${status === "success"
                      ? "bg-gradient-to-r from-green-50 to-green-100 text-green-800 border border-green-200"
                      : "bg-gradient-to-r from-red-50 to-red-100 text-red-800 border border-red-200"}
                  `}
                >
                  {message}
                </div>
              )}

              {/* Button */}
              <button
                type="submit"
                disabled={status === "loading"}
                className={`
                  w-full py-4 px-6 rounded-2xl font-semibold text-white text-lg
                  flex items-center justify-center gap-3
                  transition-all duration-400 transform
                  shadow-lg hover:shadow-xl active:scale-[0.98]
                  ${
                    status === "loading"
                      ? "bg-indigo-400 cursor-not-allowed"
                      : "bg-gradient-to-r from-indigo-500 to-blue-600 hover:from-indigo-600 hover:to-blue-700"
                  }
                `}
              >
                {status === "loading" ? (
                  <>
                    <svg className="animate-spin h-6 w-6 text-white" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Sending...
                  </>
                ) : (
                  "Send Message"
                )}
              </button>
            </form>
          </div>

          <p className="text-center text-sm text-gray-600 mt-8 font-medium">
            We'll get back to you within 1 hours
          </p>
        </div>
      </div>

      {/* Custom animations */}
      <style>{`
  @keyframes fadeInUp {
    from {
      opacity: 0;
      transform: translateY(24px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  @keyframes contactCardEnter {
    from {
      opacity: 0;
      transform: translateY(60px) scale(0.92);
    }
    to {
      opacity: 1;
      transform: translateY(0) scale(1);
    }
  }

  @keyframes pulse-slow {
    0%, 100% { opacity: 0.3; transform: scale(1); }
    50%      { opacity: 0.5; transform: scale(1.08); }
  }

  .animate-contact-card {
    animation: contactCardEnter 0.9s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
  }

  .animate-fade-in {
    animation: fadeInUp 0.7s ease-out forwards;
  }

  .animate-pulse-slow {
    animation: pulse-slow 12s infinite ease-in-out;
  }

  .delay-1000 {
    animation-delay: 1s;
  }
`}</style>

      <Footer/>
    </div>
  );
};

export default Contact;