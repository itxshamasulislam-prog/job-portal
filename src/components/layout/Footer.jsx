import { Link } from "react-router-dom";

import {
  BriefcaseBusiness,
  ArrowRight,
} from "lucide-react";

import {
  FaFacebookF,
  FaLinkedinIn,
  FaTwitter,
  FaInstagram,
} from "react-icons/fa";



const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-slate-400">

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">

        {/* Footer Main Content */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">

          {/* Brand Section */}
          <div className="space-y-5">
            <Link to="/" className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white">
                <BriefcaseBusiness size={22} />
              </div>

              <span className="text-xl font-bold text-white">
                Career<span className="text-blue-500">Hub</span>
              </span>
            </Link>

            <p className="max-w-xs text-sm leading-7 text-slate-400">
              Discover opportunities, connect with top employers, and take
              the next step toward building your dream career.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-3">
  {[
    { icon: FaFacebookF, label: "Facebook" },
    { icon: FaLinkedinIn, label: "LinkedIn" },
    { icon: FaTwitter, label: "Twitter" },
    { icon: FaInstagram, label: "Instagram" },
  ].map(({ icon: Icon, label }) => (
    <a
      key={label}
      href="https://www.linkedin.com/"
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 transition hover:border-blue-500 hover:bg-blue-600 hover:text-white"
    >
      <Icon size={17} />
    </a>
  ))}
</div> 
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-5 text-sm font-semibold text-white">
              Quick Links
            </h3>

            <ul className="space-y-4 text-sm">
              <li>
                <Link to="/" className="transition hover:text-blue-400">
                  Home
                </Link>
              </li>

              <li>
                <Link to="/jobs" className="transition hover:text-blue-400">
                  Browse Jobs
                </Link>
              </li>

              <li>
                <Link to="/saved-jobs" className="transition hover:text-blue-400">
                  Saved Jobs
                </Link>
              </li>

              <li>
                <Link to="/applications" className="transition hover:text-blue-400">
                  My Applications
                </Link>
              </li>
            </ul>
          </div>

          {/* Job Seekers */}
          <div>
            <h3 className="mb-5 text-sm font-semibold text-white">
              For Job Seekers
            </h3>

            <ul className="space-y-4 text-sm">
              <li>
                <Link to="/jobs" className="transition hover:text-blue-400">
                  Find Opportunities
                </Link>
              </li>

              <li>
                <Link to="/saved-jobs" className="transition hover:text-blue-400">
                  Bookmarked Jobs
                </Link>
              </li>

              <li>
                <Link to="/applications" className="transition hover:text-blue-400">
                  Track Applications
                </Link>
              </li>

              <li>
                <Link to="/signup" className="transition hover:text-blue-400">
                  Create Account
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Section */}
          <div>
            <h3 className="mb-5 text-sm font-semibold text-white">
              Get Started
            </h3>

            <p className="mb-5 text-sm leading-7">
              Your next career opportunity could be just one search away.
              Start exploring today.
            </p>

            <Link
              to="/jobs"
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              Explore Jobs
              <ArrowRight size={16} />
            </Link>
          </div>

        </div>

        {/* Footer Bottom */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-6 text-center sm:flex-row sm:text-left">

          <p className="text-sm">
            © {currentYear} CareerHub. All rights reserved.
          </p>

          <div className="flex gap-5 text-sm">
            <Link to="/privacy" className="transition hover:text-white">
              Privacy Policy
            </Link>

            <Link to="/terms" className="transition hover:text-white">
              Terms of Service
            </Link>
          </div>

        </div>

      </div>
    </footer>
  );
};

export default Footer;