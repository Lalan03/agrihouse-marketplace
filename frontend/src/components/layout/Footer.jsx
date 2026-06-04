import {
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-green-900 text-white">
      <div className="container-custom py-16">

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Company */}

          <div>
            <h2 className="text-3xl font-bold mb-4">
              AgriHouse
            </h2>

            <p className="text-green-100 leading-7">
              Connecting farmers directly with
              buyers across India. Empowering
              agriculture through technology
              and fair pricing.
            </p>
          </div>

          {/* Quick Links */}

          <div>
            <h3 className="text-xl font-semibold mb-5">
              Quick Links
            </h3>

            <ul className="space-y-3 text-green-100">
              <li>Home</li>
              <li>Marketplace</li>
              <li>Register</li>
              <li>Login</li>
            </ul>
          </div>

          {/* Categories */}

          <div>
            <h3 className="text-xl font-semibold mb-5">
              Categories
            </h3>

            <ul className="space-y-3 text-green-100">
              <li>Vegetables</li>
              <li>Fruits</li>
              <li>Grains</li>
              <li>Dairy</li>
              <li>Spices</li>
            </ul>
          </div>

          {/* Contact */}

          <div>
            <h3 className="text-xl font-semibold mb-5">
              Contact Us
            </h3>

            <div className="space-y-4 text-green-100">

              <div className="flex items-center gap-3">
                <Mail size={18} />
                <span>
                  support@agrihouse.com
                </span>
              </div>

              <div className="flex items-center gap-3">
                <Phone size={18} />
                <span>
                  +91 9876543210
                </span>
              </div>

              <div className="flex items-center gap-3">
                <MapPin size={18} />
                <span>India</span>
              </div>

            </div>

            {/* Social Icons */}

            <div className="flex gap-4 mt-6">

              <div className="bg-green-800 p-3 rounded-lg cursor-pointer hover:bg-green-700 transition">
                <FaFacebookF size={18} />
              </div>

              <div className="bg-green-800 p-3 rounded-lg cursor-pointer hover:bg-green-700 transition">
                <FaInstagram size={18} />
              </div>

              <div className="bg-green-800 p-3 rounded-lg cursor-pointer hover:bg-green-700 transition">
                <FaLinkedinIn size={18} />
              </div>

            </div>

          </div>

        </div>

        {/* Bottom */}

        <div className="border-t border-green-700 mt-12 pt-6 text-center text-green-200">

          <p>
            © 2026 AgriHouse Marketplace.
            All Rights Reserved.
          </p>

        </div>

      </div>
    </footer>
  );
};

export default Footer;