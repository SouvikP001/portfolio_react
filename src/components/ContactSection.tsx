import { Mail, Phone, MapPin, Send } from "lucide-react";
import {
  FaLinkedinIn,
  FaTwitter,
  FaInstagram,
  FaTwitch,
} from "react-icons/fa";

export const ContactSection = () => {
  return (
    <section id="contact" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          Get In <span className="text-primary">Touch</span>
        </h2>

        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Have a project in mind or want to collaborate? Feel free to reach
          out. I'm always open to discussing new opportunities.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Left Side */}
          <div className="flex flex-col items-center lg:items-start">
            <h3 className="text-2xl font-semibold mb-8 text-center lg:text-left">
              Contact Information
            </h3>

            <div className="space-y-6">
              <div className="flex items-start gap-2">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-1">
                  <Mail className="h-4 w-4 text-primary" />
                </div>

                <div>
                  <h4 className="font-medium leading-none mb-2">
                    Email
                  </h4>

                  <p className="text-muted-foreground">
                    souvik@gmail.com
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-1">
                  <Phone className="h-4 w-4 text-primary" />
                </div>

                <div>
                  <h4 className="font-medium leading-none mb-2">
                    Phone
                  </h4>

                  <p className="text-muted-foreground">
                  +91 9330829925
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-1">
                  <MapPin className="h-4 w-4 text-primary" />
                </div>

                <div>
                  <h4 className="font-medium leading-none mb-2">
                    Location
                  </h4>

                  <p className="text-muted-foreground">
                    West Bengal, India
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-12 text-center lg:text-left">
              <h4 className="font-medium mb-4">
                Connect With Me
              </h4>

              <div className="flex gap-5 text-xl">
                <a
                  href="#"
                  className="hover:text-primary transition-colors"
                >
                  <FaLinkedinIn />
                </a>

                <a
                  href="#"
                  className="hover:text-primary transition-colors"
                >
                  <FaTwitter />
                </a>

                <a
                  href="#"
                  className="hover:text-primary transition-colors"
                >
                  <FaInstagram />
                </a>

                <a
                  href="#"
                  className="hover:text-primary transition-colors"
                >
                  <FaTwitch />
                </a>
              </div>
            </div>
          </div>

          {/* Right Side */}
          <div className="bg-card rounded-xl p-6 shadow-lg border border-border max-w-md mx-auto w-full">
            <h3 className="text-xl font-semibold text-center mb-6">
              Send a Message
            </h3>

            <form className="space-y-4">
              <div>
                <label className="block mb-2 text-sm">
                  Your Name
                </label>

                <input
                  type="text"
                  placeholder="John Doe..."
                  className="w-full px-4 py-2.5 rounded-lg bg-background border border-border focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div>
                <label className="block mb-2 text-sm">
                  Your Email
                </label>

                <input
                  type="email"
                  placeholder="john@gmail.com"
                  className="w-full px-4 py-2.5 rounded-lg bg-background border border-border focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <div>
                <label className="block mb-2 text-sm">
                  Your Message
                </label>

                <textarea
                  rows={4}
                  placeholder="Hello, I'd like to talk about..."
                  className="w-full px-4 py-2.5 rounded-lg bg-background border border-border resize-none focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              <button
                type="submit"
                className="cosmic-button w-full flex items-center justify-center gap-2"
              >
                Send Message
                <Send size={16} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};