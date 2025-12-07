import React from 'react'
import img81 from "../assets/8.1.avif"
import img82 from "../assets/8.2.avif"
import img83 from "../assets/8.3.avif"
import img91 from  "../assets/9.1.svg"
import img92 from  "../assets/9.2.svg"
import img93 from  "../assets/9.3.svg"
import img94 from  "../assets/9.4.svg"
import logo from "../assets/logo.svg"
import app from "../assets/app.svg"
import google from "../assets/goog.svg"
import {
  FaFacebookSquare,
  FaInstagram,
  FaLinkedinIn,
  FaTiktok,
  FaPinterestP,
  FaYoutube,
  FaWordpressSimple,
  FaGoogle,
} from "react-icons/fa";
import { SiX, SiMastodon } from "react-icons/si";
import { AiOutlineSend } from "react-icons/ai";
import { BsInstagram } from "react-icons/bs"; // for Instagram variant in the image
import { GiButterfly } from "react-icons/gi"; // butterfly icon

let Publer2=()=> {
const features = [
  {
    title: 'Link In Bio',
    description: 'Design a custom, free Link in Bio for your Instagram to boost clicks and drive sales.',
    image: img81,
    link: '#',
  },
  {
    title: 'Recycling',
    description: 'Recycle and repurpose your top social media content to boost engagement.',
    image:img82,
    link: '#',
  },
  {
    title: 'Browser Extension',
    description: 'Share online content on social media with a single click.',
    image: img83,
    link: '#',
  },
];

const reasons = [
  {
    title: 'Customizable plans',
    description: 'tailored  to fit your business needs.',
    image: img91,
  },
  {
    title: '24/5 expert support',
    description: 'via live chat whenever you need help.',
    image: img92,
  },
  {
    title: 'Publer Mobile App',
    description: 'to manage your socials anytime, anywhere.',
    image: img93,
  },
  {
    title: 'New features loading',
    description: 'to keep you ahead of the game.',
    image: img94,
  },
];
const icons = [
  { Icon: FaFacebookSquare, label: "Facebook" },
  { Icon: BsInstagram, label: "Instagram" }, // using BsInstagram as closer to image style
  { Icon: FaLinkedinIn, label: "LinkedIn" },
  { Icon: FaInstagram, label: "Instagram Alt" }, // your code had Instagram twice, so both shown
  { Icon: FaTiktok, label: "TikTok" },
  { Icon: SiX, label: "X (Twitter)" },
  { Icon: SiMastodon, label: "Mastodon" },
  { Icon: GiButterfly, label: "Butterfly" },
  { Icon: FaPinterestP, label: "Pinterest" },
  { Icon: FaYoutube, label: "YouTube" },
  { Icon: FaWordpressSimple, label: "Wordpress" },
  { Icon: FaGoogle, label: "Google" },
  { Icon: AiOutlineSend, label: "Telegram" },
];

  return (
    <div>
        <section className="py-16 bg-white text-center">
      <h2 className="text-3xl md:text-5xl text-gray-800 font-bold mb-6">More features you will love</h2>
      <button className="bg-teal-500 hover:bg-teal-600 text-white font-semibold py-2 px-6 rounded-full mb-12">
        Explore Features
      </button>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto px-4">
        {features.map(({ title, description, image, link }, index) => (
          <div key={index} className="bg-blue-50 p-6 rounded-xl shadow hover:shadow-md transition duration-300">
            <h3 className="text-lg font-bold mb-2 text-left text-gray-800 ">{title}</h3>
            <p className="text-gray-700 text-left mb-2 font-semibold">{description}</p>
            <a href={link} className="text-blue-400 font-bold text-l text-left block mb-4">
              Learn more
            </a>
            <img src={image} alt={title} className="mx-auto h-40 object-contain" />
          </div>
        ))}
      </div>
    </section>
    {/* ----------------------------------------------------- */}

    <section className="py-16 bg-white text-center">
      <h2 className="text-3xl md:text-5xl text-gray-800 font-bold mb-4">Why choose Publer?</h2>
      <button className="bg-teal-500 hover:bg-teal-600 text-white font-semibold py-2 px-6 rounded-full mb-12">
        Get Started For Free
      </button>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 h-[250px] max-w-7xl mx-auto px-4">
        {reasons.map(({ title, description, image }, index) => (
          <div key={index} className="bg-blue-50 rounded-xl p-6 shadow hover:shadow-md transition duration-300">
            <p className="text-left text-gray-700 text-l font-semibold">
              <span className="text-blue-600 font-bold">{title}</span> {description}
            </p>
            <img
              src={image}
              alt={title}
              className="mt-6 mx-auto h-20 w-20 object-contain"
            />
          </div>
        ))}
      </div>
    </section>
    {/* -------------------------------------------------------------- */}

    <section className="bg-gray-900 h-[500px] text-white py-34 text-center item-center">
      <h1 className="text-3xl md:text-5xl font-bold mb-10"><br />
        Maximize Your Social <br />Media Impact with Publer
      </h1>
      <button className="bg-gradient-to-r from-cyan-400 to-green-400 text-black font-semibold py-3 px-8 rounded-full text-lg hover:opacity-90 transition">
        Try for free
      </button>
    </section>


    <div className="bg-gray-900 flex pl-55 flex-row gap-[40px] items-center">
      <div className="flex mb-3 items-center">
        <img src={logo} alt="Publer Logo" className="h-12 mr-2" />
        <p className="text-l font-semibold text-gray-300 pl-12">
          The ultimate hub for social media management
        </p>
      </div>

      {/* Social Icons */}
      <div className="flex items-center gap-1 mt-6 pl-18">
        {icons.map(({ Icon, label }) => (
          <div
            key={label}
            title={label}
            className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center hover:bg-gray-700 cursor-pointer text-white"
          >
            <Icon size={18} />
          </div>
        ))}
      </div>
    </div>

    <footer className="bg-gray-900 text-xl text-gray-300 px-6 md:px-16 pt-16 pb-10">
      <div className="max-w-7xl text-xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 pl-25">
        
    

        {/* Features */}
        <div>
          <h4 className="text-white font-bold mb-4">Features</h4>
          <ul className="space-y-1 text-semibold">
            <li>AI Assistant</li>
            <li>Calendar Planner</li>
            <li>Bulk Scheduling</li>
            <li>In-Depth Analytics</li>
            <li>Agency Features</li>
            <li>Browser Extension</li>
            <li>Link In Bio</li>
          </ul>
        </div>

        {/* Integrations */}
        <div>
          <h4 className="text-white font-semibold mb-4">Integrations ↗</h4>
          <ul className="space-y-1 text-semibold">
            <li>Facebook</li>
            <li>Instagram</li>
            <li>LinkedIn</li>
            <li>Google Business</li>
            <li>Twitter / X</li>
            <li>TikTok</li>
            <li>YouTube</li>
          </ul>
        </div>

        {/* Resources & Company */}
        <div>
          <h4 className="text-white font-semibold mb-4">Resources</h4>
          <ul className="space-y-1 text-semibold">
            <li>Blog</li>
            <li>Help Center</li>
            <li>API Docs</li>
            <li>Case Studies</li>
            <li>Product Updates</li>
            <li>Roadmap</li>
            <li>Status</li>
          </ul>

         
        </div>
        <div> <h4 className="text-white font-semibold mb-4">Company</h4>
          <ul className="space-y-1 text-semibold">
            <li>About us</li>
            <li>Careers</li>
            <li>Plans & Pricing</li>
            <li>Affiliate Program</li>
            <li>Feedback</li>
          </ul></div>
      </div>

      {/* Divider */}
      <div className="border-t border-gray-700 my-12" />

      {/* Bottom grid section */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
        
        {/* Free Social Media Tools */}
        <div>
          <h4 className="text-white font-semibold mb-4">Free Social Media Tools ↗</h4>
          <ul className="space-y-1 text-semibold">
            <li>Photo/Video Downloader</li>
            <li>Social Media Holiday Calendar</li>
            <li>Social Media Competitor Analysis</li>
            <li>Social Media Post Preview</li>
            <li>Instagram Feed Planner</li>
            <li>Bold & Italic Text Generator</li>
            <li>AI Post Generator</li>
            <li>Trending Posts Explorer</li>
            <li>Latest News Explorer</li>
          </ul>
        </div>

        {/* Compare section */}
        <div>
          <h4 className="text-white font-semibold mb-4">Compare</h4>
          <ul className="space-y-1 text-semibold">
            <li>Publer vs. Hootsuite</li>
            <li>Publer vs. Sprout Social</li>
            <li>Publer vs. Later</li>
            <li>Publer vs. Buffer</li>
            <li>Publer vs. Planable</li>
            <li>Publer vs. SocialPilot</li>
            <li>Publer vs. Metricool</li>
            <li>Publer vs. ContentStudio</li>
            <li>Publer vs. Agorapulse</li>
          </ul>
        </div>

        {/* Newsletter + Apps */}
        <div>
          <h4 className="text-white font-semibold mb-4">Join Our Newsletter!</h4>
          <p className="text-sm mb-4">
            Get the latest social media news & updates straight to your inbox!
          </p>
          <div className="flex items-center gap-2 mb-6">
            <input
              type="email"
              placeholder="Your email here"
              className="w-full px-4 py-2 rounded-md bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-400"
            />
            <button className="bg-cyan-500 hover:bg-cyan-600 text-white font-semibold px-4 py-2 rounded-md">
              Subscribe
            </button>
          </div>

          <h4 className="text-white font-semibold mb-3">
            Download <span className="underline underline-offset-4">Publer App</span> to manage socials anywhere!
          </h4>
          <div className="flex gap-3">
            <img src={app} alt="Download on App Store" className="h-10" />
            <img src={google} alt="Get it on Google Play" className="h-10" />
          </div>
        </div>
      </div>

      {/* Footer bottom bar */}
      <div className="border-t border-gray-700 mt-12 pt-6 text-sm text-gray-400 flex flex-col md:flex-row justify-between items-center">
        <p>© 2025 Kalemi Code. All rights reserved.</p>
        <div className="flex items-center gap-4 mt-3 md:mt-0">
          <div className="flex items-center gap-1">
            <span>English</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M19 9l-7 7-7-7" />
            </svg>
          </div>
          <a href="#" className="hover:text-white">Terms of service</a>
          <a href="#" className="hover:text-white">Privacy policy</a>
        </div>
      </div>
    </footer>



    </div>
  )
}

export default Publer2;