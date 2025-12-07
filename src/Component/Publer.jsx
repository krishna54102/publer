import { useEffect, useState } from "react";
import { FaPlus, FaTimes } from "react-icons/fa";
import logo from  '../assets/logo.svg'
import img2 from "../assets/2.1.avif";
import img21 from "../assets/2.2.avif";
import img31 from "../assets/3.1.avif";
import img32 from "../assets/3.2.avif";
import img33 from "../assets/3.3.avif";
import img34 from "../assets/3.4.avif";
import img35 from "../assets/3.5.avif";
import img36 from "../assets/3.6.avif";
import img37 from "../assets/3.7.avif";
import img38 from "../assets/3.8.avif";
import img39 from "../assets/3.9.avif";
import img310 from "../assets/3.10.avif";
import img311 from "../assets/3.11.avif";
import img41 from "../assets/4.1.svg";
import img42 from "../assets/4.2.svg";
import img43 from "../assets/4.3.svg";
import img61 from "../assets/6.1.svg";
import img62 from "../assets/6.2.svg";
import img63 from "../assets/6.3.svg";
import img71 from "../assets/7.11.avif"
import img72 from "../assets/7.12.avif"
import img73 from "../assets/7.13.avif"
import img74 from "../assets/7.14.avif"
import img75 from "../assets/7.15.avif"

const Publer = () => {
  const [showHeader, setShowHeader] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > lastScrollY) {
        setShowHeader(false); // Hide on scroll down
      } else {
        setShowHeader(true); // Show on scroll up
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);
  const images = [
    img31,
    img32,
    img33,
    img34,
    img35,
    img36,
    img37,
    img38,
    img39,
    img310,
    img311,
  ];

  //   ---
  const [openIndex, setOpenIndex] = useState(null);

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const items = [
    {
      icon: "📅",

      title: "Schedule & save time",

      image:
        " https://framerusercontent.com/images/SiR7yO0yfiqgxQjh2kXhxhzuRc.png?scale-down-to=512 ",

      content: (
        <>
          <p>
            Stay in the loop, get inspired, and keep your socials{" "}
            <b>fresh with content</b>:
          </p>

          <ul className="list-disc ml-5 mt-2">
            <li>
              Stay ahead of the curve by joining online trends with{" "}
              <b>Trending Posts</b>.
            </li>

            <li>
              Keep your audience informed with the latest <b>Industry News</b>.
            </li>

            <li>
              Share fresh, high-quality content from trusted sources using{" "}
              <b>RSS Feeds</b>.
            </li>
          </ul>

          <a href="#" className="text-blue-600 font-medium mt-2 inline-block">
            Start Exploring
          </a>
        </>
      ),
    },

    {
      icon: "📊",

      title: "Maximize results with analytics",

      image:
        "https://framerusercontent.com/images/oV5WeJh1VDoVVGkmvKNibkyVP4.png?scale-down-to=1024",

      content: (
        <>
          <p>
            Stay in the loop, get inspired, and keep your socials{" "}
            <b>fresh with content</b>:
          </p>

          <ul className="list-disc ml-5 mt-2">
            <li>
              Stay ahead of the curve by joining online trends with{" "}
              <b>Trending Posts</b>.
            </li>

            <li>
              Keep your audience informed with the latest <b>Industry News</b>.
            </li>

            <li>
              Share fresh, high-quality content from trusted sources using{" "}
              <b>RSS Feeds</b>.
            </li>
          </ul>

          <a href="#" className="text-blue-600 font-medium mt-2 inline-block">
            Start Exploring
          </a>
        </>
      ),
    },

    {
      icon: "✍️",

      title: "Create engaging content in minutes",

      image:
        "  https://framerusercontent.com/images/rsrkQfZrtt67fHlsouA67BoX7g.png?scale-down-to=1024",

      content: (
        <>
          <p>
            Stay in the loop, get inspired, and keep your socials{" "}
            <b>fresh with content</b>:
          </p>

          <ul className="list-disc ml-5 mt-2">
            <li>
              Stay ahead of the curve by joining online trends with{" "}
              <b>Trending Posts</b>.
            </li>

            <li>
              Keep your audience informed with the latest <b>Industry News</b>.
            </li>

            <li>
              Share fresh, high-quality content from trusted sources using{" "}
              <b>RSS Feeds</b>.
            </li>
          </ul>

          <a href="#" className="text-blue-600 font-medium mt-2 inline-block">
            Start Exploring
          </a>
        </>
      ),
    },

    {
      icon: "🤝",

      title: "Streamline collaboration & approvals",

      image:
        "https://framerusercontent.com/images/qbaWSZgENLwH4YJQ4VEiAvviLbE.png?scale-down-to=1024",

      content: (
        <>
          <p>
            Stay in the loop, get inspired, and keep your socials{" "}
            <b>fresh with content</b>:
          </p>

          <ul className="list-disc ml-5 mt-2">
            <li>
              Stay ahead of the curve by joining online trends with{" "}
              <b>Trending Posts</b>.
            </li>

            <li>
              Keep your audience informed with the latest <b>Industry News</b>.
            </li>

            <li>
              Share fresh, high-quality content from trusted sources using{" "}
              <b>RSS Feeds</b>.
            </li>
          </ul>

          <a href="#" className="text-blue-600 font-medium mt-2 inline-block">
            Start Exploring
          </a>
        </>
      ),
    },

    {
      icon: "🔍",

      title: "Explore the latest trends & industry news",

      image:
        "  https://framerusercontent.com/images/npOZmE6yKcnnbwEhjkjyawuUpk.png?scale-down-to=1024",

      content: (
        <>
          <p>
            Stay in the loop, get inspired, and keep your socials{" "}
            <b>fresh with content</b>:
          </p>

          <ul className="list-disc ml-5 mt-2">
            <li>
              Stay ahead of the curve by joining online trends with{" "}
              <b>Trending Posts</b>.
            </li>

            <li>
              Keep your audience informed with the latest <b>Industry News</b>.
            </li>

            <li>
              Share fresh, high-quality content from trusted sources using{" "}
              <b>RSS Feeds</b>.
            </li>
          </ul>

          <a href="#" className="text-blue-600 font-medium mt-2 inline-block">
            Start Exploring
          </a>
        </>
      ),
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setOpenIndex((prevIndex) => {
        if (prevIndex === null || prevIndex === items.length - 1) {
          return 0;
        }

        return prevIndex + 1;
      });
    }, 3000);

    return () => clearInterval(interval);
  }, [items.length]);

// -------------------------------------------------------------------

const testimonials = [
  {
    name: 'Peter Gillan',
    title: 'Director at Qualis',
    image: img71,
    platform: 'G2',
    rating: 5,
    headline: 'Fantastic Value For Money',
    review: 'Great tool, and fantastic value for money. The CSV bulk upload is a lifesaver for us.',
  },
  {
    name: 'Gilbeli Girodier González',
    title: 'Founder of Girodier Company',
    image: img72,
    platform: 'G2',
    rating: 5,
    headline: 'Amazing for Starting Business Owners',
    review: 'The client approval feature as well as the monthly report are my favorite ones.',
  },
  {
    name: 'Yago Taguchi Ruksenas',
    title: 'Software Developer',
    image: img73,
    platform: 'Google',
    rating: 5,
    headline: 'Best Scheduling Tool',
    review: `The features are super intuitive. I loved the calendar and bulk scheduling the most.`,
  },
  {
    name: 'Jonathan B.',
    title: 'Marketing Director',
    image: img74,
    platform: 'Facebook',
    rating: 5,
    headline: 'Publer is a powerhouse for smart, stress-free social scheduling',
    review: `Auto-schedule and bulk upload save our team hours every week. Great for agencies.`,
  },
  {
    name: 'Alvin Nurse',
    title: 'Reboot Fitness Coaching',
    image: img75,
    platform: 'Facebook',
    rating: 5,
    headline: 'Simple to use with great range of features',
    review: `It helps me stay on top of my posting schedule and store content ready for use.`,
  },
];


  const [index, setIndex] = useState(0);
  const { name, title, image, platform, rating, headline, review } = testimonials[index];

  const prev = () => {
    setIndex((index - 1 + testimonials.length) % testimonials.length);
  };

  const next = () => {
    setIndex((index + 1) % testimonials.length);
  };

  return (
    <div>
      {/* Top Banner + Navbar (Sticky Header) */}
      <div
        className={`fixed top-0 left-0 w-full z-50 transition-transform duration-300 ${
          showHeader ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        {/* Top Banner */}
        <div className="bg-[#005696] text-white text-center py-2 text-sm">
          <span className="bg-white text-[#005696] px-2 py-0.5 rounded-full font-bold mr-2">
            New
          </span>
          <span>Switch To Your Native Language</span>
          <span className="ml-1 text-xs font-semibold">ITDEFRES</span>
        </div>

        {/* Navigation Bar */}
        <nav className="flex items-center justify-between px-6 py-4 bg-white shadow">
          {/* Logo */}
          <div className="flex items-center space-x-2 pl-20">
           <img src={logo} alt="" />
          </div>

          {/* Nav Links */}
          <ul className="hidden md:flex text-xl space-x-8 text-gray-900 font-medium pr-55">
            <li className="cursor-pointer hover:text-[#009ca6]">Features</li>
            <li className="cursor-pointer hover:text-[#009ca6]">Free Tools</li>
            <li className="cursor-pointer hover:text-[#009ca6]">
              Integrations
            </li>
            <li className="cursor-pointer hover:text-[#009ca6]">Resources</li>
            <li className="cursor-pointer hover:text-[#009ca6]">Pricing</li>
          </ul>

          {/* Right Side */}
          <div className="flex items-center space-x-4 pr-20">
            <select className="border border-gray-300 rounded px-2 py-1 text-sm">
              <option>EN</option>
              <option>IT</option>
              <option>DE</option>
              <option>FR</option>
              <option>ES</option>
            </select>
            <button className="text-gray-800 font-medium px-4 py-1 rounded-full hover:bg-gray-100 border">
              Log in
            </button>
            <button className="bg-[#00a9a6] text-white px-5 py-2 rounded-full font-semibold hover:bg-[#009ca6]">
              Get started now
            </button>
          </div>
        </nav>
      </div>

      {/* Page Content */}
      <div className="pt-40 px-6">
        {/* Hero Section */}
        <section className="text-center px-4 mt-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 leading-tight">
            Streamline Your Social
            <br />
            Media & Get Real Results
          </h1>
          <p className="mt-4 text-gray-600 text-lg flex justify-center items-center gap-2">
            <span className="text-[#00a9a6] text-xl">▶</span>
            Manage, automate, and track your social media success
          </p>

          <div className="mt-8">
            <button className="bg-[#00a9a6] text-white px-6 py-3 rounded-full font-semibold text-lg hover:bg-[#009ca6]">
              Get Started For Free
            </button>
            <p className="mt-2 text-gray-500 text-sm italic">
              No credit card required.
            </p>
          </div>
        </section>

        {/* Tab Buttons */}
        <div className="flex gap-7 p-10 pl-120 mt-16">
          <button className="px-4 py-2 rounded-full bg-slate-300 font-semibold">
            Plan
          </button>
          <button className="px-4 py-2 rounded-full bg-white hover:bg-slate-300 font-semibold">
            Schedule
          </button>
          <button className="px-4 py-2 rounded-full bg-white hover:bg-slate-300 font-semibold">
            Explore
          </button>
          <button className="px-4 py-2 rounded-full bg-white hover:bg-slate-300 font-semibold">
            Collaborate
          </button>
          <button className="px-4 py-2 rounded-full bg-white hover:bg-slate-300 font-semibold">
            Analyze
          </button>
        </div>

        {/* Image Section */}
        <div className="flex w-full  pl-40 mt-10">
          <img
            className=" h-[699px] w-[22%]"
            src={img21}
            alt="Left side"
          />
          <img
            className=" h-[699px] w-[70%]"
            src={img2}
            alt="Main content"
          />
        </div>
      </div>

      <br />
      <br />
      <br />

      <marquee
        behavior="scroll"
        direction="left"
        scrollamount="5"
        loop="infinite"
        className="py-6 bg-white"
      >
        {[
          img31,
          img32,
          img33,
          img34,
          img35,
          img36,
          img37,
          img38,
          img39,
          img310,
          img311,
        ].map((img, index) => (
          <img
            key={index}
            src={img}
            alt={`Badge ${index + 1}`}
            className="h-20 w-auto mr-6 rounded-md shadow-md inline-block"
          />
        ))}
      </marquee>

      <div className="text-center py-10 max-w-6xl mx-auto">
        <h2 className="text-7xl font-semibold mb-8 text-gray-700 ">
          Results that speak for <br /> themselves
        </h2>
        <br />
        <div className="flex flex-col md:flex-row justify-center iteam-center h-[350px] w-[100%] gap-8">
          <div className="bg-cyan-100 p-10  rounded-lg flex flex-col items-center h-full  text-cyan-700">
            <img src={img41} alt="" className="h-[110px]" />
            <span className="text-4xl font-bold">+300%</span>
            <p className="mt-2  text-xl text-gray-700 font-semibold text-black">
              increase in engagement <br /> across social platforms
            </p>
          </div>

          <div className="bg-rose-100 p-10 rounded-lg flex flex-col items-center text-rose-500">
            <img src={img42} alt="" className="h-[110px]" />
            <span className="text-4xl font-bold">2x faster</span>
            <p className="mt-2  text-xl font-semibold text-gray-700">
              content creation and <br />
              scheduling
            </p>
          </div>

          <div className="bg-yellow-50 p-10  rounded-lg flex flex-col items-center text-yellow-700">
            <img src={img43} alt="" className="h-[110px]" />
            <span className="text-3xl font-bold ">Save 5+ hours</span>
            <p className="mt-2  text-xl font-semibold text-gray-700">
              weekly on social media tasks
            </p>
          </div>
        </div>
      </div>

      {/* --------------------------------------------------- */}
      <div className="  flex flex-col items-center justify-center h-[400px] px-4">
        <h1 className="text-5xl font-semibold text-center max-w-xl mb-4">
          Everything you need to <br /> succeed in one platform.
        </h1>
        <p className="text-xl font-semibold text-gray-600 text-5xl">
          Close all tabs. You only need Publer.
        </p>
        <br />
        <button className="bg-teal-600 text-xl text-white font-bold px-6 py-3 rounded-full hover:bg-teal-700 transition">
          Start Free Trial
        </button>
      </div>

      {/* ---------------------- */}
      <section className="  w-screen h-full mb-50 flex flex-row items-center justify-center text-center   pl-40 px-0 py-20">
        <div className="flex flex-row w-screen gap-0">
          <div className="w-[46%] px-6 space-y-3">
            {items.map((item, index) => (
              <div
                key={index}
                className="border rounded-lg shadow-sm overflow-hidden"
              >
                <button
                  className="flex justify-between items-center w-full p-4 text-left font-medium hover:bg-gray-50"
                  disabled
                >
                  <span className="flex items-center gap-2 text-lg">
                    <span>{item.icon}</span> {item.title}
                  </span>

                  <span>
                    {openIndex === index ? (
                      <FaTimes className="text-gray-500" />
                    ) : (
                      <FaPlus className="text-gray-500" />
                    )}
                  </span>
                </button>

                <div
                  className={`transition-all duration-300 ease-in-out ${
                    openIndex === index ? "max-h-screen p-4" : "max-h-0 p-0"
                  } overflow-hidden text-gray-600`}
                >
                  {item.content}
                </div>
              </div>
            ))}
          </div>

          <div className="w-1/2 px-6   flex items-center justify-center">
            <img
              src={items[openIndex !== null ? openIndex : 0].image}
              alt={items[openIndex !== null ? openIndex : 0].title}
              className={`transition-all duration-300 ease-in-out ${
                openIndex !== null
                  ? "opacity-100 scale-100"
                  : "opacity-0 scale-95"
              } h-[500px] w-[40%] rounded-lg shadow-lg`}
              style={{ width: "100%", objectFit: "cover" }}
            />
          </div>
        </div>
      </section>

      {/* --------------------------------------- */}

      <section className="text-center px-1 bg-white">
        <h2 className="text-5xl font-bold text-gray-900 mb-4">
          Grow big with a platform that <br />
          just works!
        </h2>
        <button className="bg-teal-500 text-white px-6 py-3 rounded-full font-semibold hover:bg-teal-600 transition mb-12">
          Get Started For Free
        </button>

        <div className="grid h-[300px] grid-cols-1 iteam-center w-[90%] md:grid-cols-3 gap-6 px-6  mx-auto">
          {/* Card 1 */}
          <div className="bg-indigo-50 p-6 rounded-xl shadow-sm">
            <img
              src={img61}
              alt=""
              className="h-[100px] justify-center pl-40"
            />
            <h3 className="text-2xl font-bold text-indigo-700">12</h3>
            <p className="text-gray-700 font-semibold text-2xl">years of expertise in the <br />industry</p>
          </div>

          {/* Card 2 */}
          <div className="bg-green-50 p-6 rounded-xl shadow-sm">
            <img src={img62} alt="" className="h-[100px] justify-center pl-40" />
            <h3 className="text-2xl font-bold text-green-700">520K+</h3>
            <p className="text-gray-700 font-semibold text-2xl">
              happy users worldwide <br /> trusting our platform
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-pink-50 p-6 rounded-xl  shadow-sm">
            <img src={img63} alt="" className="h-[100px] justify-center pl-40" />
            <h3 className="text-2xl font-bold text-pink-700">1.5M</h3>
            <p className="text-gray-700 font-semibold text-2xl">posts scheduled <br />with Publer</p>
          </div>
        </div>
      </section>
<br /><br /><br /><br />
    {/* --------------------------------------------------------------------------------------------------------------- */}

     <div className="flex flex-col md:flex-row items-center h-[400px] w-[80%] bg-white p-6 rounded-lg shadow-md  mx-auto relative transition-all duration-500">
      
      {/* Left arrow */}
      <button onClick={prev} className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-gray-200 p-2 rounded-full hover:bg-gray-300 z-10">
        &lt;
      </button>

      {/* Image */}
      <img src={image} alt={name} className="w-90 h-90 object-cover rounded-xl shadow-md" />

      {/* Text */}
      <div className="ml-6 mt-4 md:mt-0">
        {/* Stars */}
        <div className="flex space-x-1 mb-2">
          {[...Array(rating)].map((_, i) => (
            <span key={i} className="text-yellow-400 text-xl">★</span>
          ))}
        </div>

        {/* Headline */}
        <h3 className="text-xl font-semibold mb-2">{headline}</h3>

        {/* Review */}
        <p className="text-gray-700 mb-4">{review}</p>

        {/* Name & Title */}
        <div>
          <p className="font-bold">{name}</p>
          <p className="text-gray-500">{title}</p>
        </div>

        {/* Platform */}
        <div className="mt-2">
          <span className="text-sm text-blue-500 font-medium">{platform} Review</span>
        </div>
      </div>

      {/* Right arrow */}
      <button onClick={next} className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-gray-200 p-2 rounded-full hover:bg-gray-300 z-10">
        &gt;
      </button>
    </div>
    </div>
  );
};

export default Publer;
