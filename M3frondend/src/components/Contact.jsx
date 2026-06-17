import React, { useState, useEffect } from "react";
import {
  FaMapMarkerAlt,
  FaPhone,
  FaEnvelopeOpen,
  FaFacebookF,
  FaTwitter,
  FaGooglePlusG,
  FaTelegramPlane,
} from "react-icons/fa";

const API_BASE = "http://localhost:8000";

const FALLBACK = {
  address: "1010 Avenue, sw 54321, chandigarh",
  phone: "9876543210 0",
  email: "mail@info.com",
  about:
    "Lorem ipsum dolor sit amet, consec tetur adipisicing elit, sed do eiusmod tempor incididuntut consec tetur adipisicing elit, Lorem ipsum dolor sit amet.",
  logo_url: "https://i.ibb.co/QDy827D/ak-logo.png",
  facebook: "#",
  twitter: "#",
  google: "#",
  copyright_name: "Anup",
  copyright_url: "https://codepen.io/anupkumar92/",
  useful_links:
    "Home,about,services,portfolio,Contact,About us,Our Services,Expert Team,Contact us,Latest News",
  footer_links: "Home,Terms,Privacy,Policy,Contact",
};

const Contact = () => {
  const [data, setData] = useState(FALLBACK);

  useEffect(() => {
    fetch(`${API_BASE}/api/contact/`)
      .then((r) => r.json())
      .then((res) => {
        if (res.address) setData(res);
      })
      .catch(() => {});
  }, []);

  const usefulLinks = data.useful_links
    .split(",")
    .map((l) => l.trim())
    .filter(Boolean);
  const footerLinks = data.footer_links
    .split(",")
    .map((l) => l.trim())
    .filter(Boolean);

  return (
    <footer id="contact" className="relative text-black dark:text-white">
      <div className="mx-auto max-w-6xl px-4">
        {/* CTA Section */}
        <div className="border-b border-[#373636] py-10">
          <div className="grid gap-8 md:grid-cols-3">
            <div className="flex items-start gap-4">
              <FaMapMarkerAlt className="mt-1 text-3xl text-lime-600" />
              <div>
                <h4 className="text-xl font-semibold text-black dark:text-white">
                  Find us
                </h4>
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  {data.address}
                </span>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <FaPhone className="mt-1 text-3xl text-lime-600" />
              <div>
                <h4 className="text-xl font-semibold text-black dark:text-white">
                  Call us
                </h4>
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  {data.phone}
                </span>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <FaEnvelopeOpen className="mt-1 text-3xl text-lime-600" />
              <div>
                <h4 className="text-xl font-semibold text-black dark:text-white">
                  Mail us
                </h4>
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  {data.email}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Content */}
        <div className="py-10">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
            {/* Logo + About */}
            <div>
              <a href="/" className="mb-6 inline-block">
                <img src={data.logo_url} alt="logo" className="max-w-[200px]" />
              </a>
              <p className="mb-5 text-sm leading-7 text-gray-600 dark:text-gray-400">
                {data.about}
              </p>
              <div>
                <span className="mb-4 block text-xl font-bold text-black dark:text-white">
                  Follow us
                </span>
                <div className="flex items-center gap-3">
                  <a
                    href={data.facebook}
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-[#3B5998] text-white"
                  >
                    <FaFacebookF />
                  </a>
                  <a
                    href={data.twitter}
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-[#55ACEE] text-white"
                  >
                    <FaTwitter />
                  </a>
                  <a
                    href={data.google}
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-lime-600 text-white"
                  >
                    <FaGooglePlusG />
                  </a>
                </div>
              </div>
            </div>

            {/* Useful Links */}
            <div>
              <h3 className="relative mb-10 text-xl font-semibold text-black after:absolute after:-bottom-4 after:left-0 after:h-[2px] after:w-[50px] after:bg-[#ff5e14] dark:text-white">
                Useful Links
              </h3>
              <ul className="grid grid-cols-2 gap-y-3">
                {usefulLinks.map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-gray-700 hover:text-lime-600 dark:text-gray-300"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Subscribe */}
            <div>
              <h3 className="relative mb-10 text-xl font-semibold text-black after:absolute after:-bottom-4 after:left-0 after:h-[2px] after:w-[50px] after:bg-[#ff5e14] dark:text-white">
                Subscribe
              </h3>
              <p className="mb-6 text-sm text-gray-600 dark:text-gray-400">
                Don't miss to subscribe to our new feeds, kindly fill the form
                below.
              </p>
              <form className="relative overflow-hidden">
                <input
                  type="text"
                  placeholder="Email Address"
                  className="w-full border border-gray-300 bg-white px-7 py-3.5 text-black placeholder:text-gray-500 focus:outline-none dark:border-gray-700 dark:bg-gray-800 dark:text-white dark:placeholder:text-gray-400"
                />
                <button
                  type="button"
                  className="absolute right-0 top-0 border border-lime-600 bg-lime-600 px-5 py-[13px]"
                >
                  <FaTelegramPlane className="-rotate-6 text-[22px] text-white" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="bg-green-200 py-6 dark:bg-gray-900">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-center lg:flex-row lg:text-left">
          <p className="text-sm text-gray-700 dark:text-gray-300">
            Copyright © 2018, All Right Reserved{" "}
            <a
              href={data.copyright_url}
              className="text-[#5ece47] hover:underline"
            >
              {data.copyright_name}
            </a>
          </p>
          <ul className="flex flex-wrap items-center justify-center gap-5">
            {footerLinks.map((item) => (
              <li key={item}>
                <a
                  href="#"
                  className="text-sm text-gray-700 hover:text-[#ff5e14] dark:text-gray-300"
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Contact;
