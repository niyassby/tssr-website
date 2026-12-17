"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { FaFacebookF, FaInstagram, FaWhatsapp } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { HiMapPin, HiPhone } from "react-icons/hi2";
import { MobileNav } from "./MobileNav";
import { images } from "@/lib/constants/assets";
import { PORTAL_URL, siteConfig } from "@/lib/constants/site";

const socialIcons = [
  { icon: FaFacebookF, label: "Facebook", Link: siteConfig.social.facebook },
  { icon: FaInstagram, label: "Instagram", Link: siteConfig.social.instagram },
  { icon: FaXTwitter, label: "X (Twitter)", Link: siteConfig.social.x },
  { icon: FaWhatsapp, label: "WhatsApp", Link: siteConfig.social.whatsapp },
].filter((item) => item.Link); // an icon without a URL did nothing when clicked

function NavMenu() {
  const [scrolling, setScrolling] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolling(window.scrollY > 0);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header className="fixed top-0 z-50 w-full ">
      <div className="w-full border-b max-lg:hidden ">
        <div className="flex justify-between max-w-[85rem] px-3 mx-auto">
          <div className="flex divide-x">
            <div className="flex items-center gap-1 text-neutral-600 pr-3 py-5">
              <HiPhone size={20} aria-hidden />
              <p className="text-sm">+91 9400867461</p>
            </div>
            <div className="flex items-center gap-1 text-neutral-600 pl-3 py-5">
              <HiMapPin size={20} aria-hidden />
              <p className="text-sm">TSSR Council, TSSR Bhavan, Thamarassery, Calicut, Kerala</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <p className="text-sm text-neutral-600">Follow us</p>
            <div className="flex divide-x">
              {socialIcons.map((item, i) => (
                <a
                  key={i}
                  href={item.Link || undefined}
                  aria-label={item.label}
                  target={item.Link ? "_blank" : undefined}
                  rel={item.Link ? "noopener noreferrer" : undefined}
                  className="py-5 px-5 hover:-translate-y-1 text-theme-500 transition-all"
                >
                  <item.icon size={18} aria-hidden />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className={`${scrolling ? "fixed top-0 bg-white shadow-sm py-5" : "py-5"} w-full transition-all duration-300`}>
        <div className={`w-full max-w-[85rem] px-4 mx-auto  flex items-center gap-1 justify-between bggray-500 `}>
          <Link href="/" aria-label="TSSR Council – Home" className="shrink-0">
            <img className="w-32 md:w-48 lg:max-xl:w-32" src={images.brand.logoFull} alt="TSSR Council logo" />
          </Link>
          <Navbar />
          <div className="flex items-center gap-2">
            <a href={`${PORTAL_URL}/#/Login`} rel="noopener">
              <Button className="bg-theme-400 cursor-pointer hover:bg-theme-600 max-sm:px-2 text-white">
                Study Centre Login
              </Button>
            </a>
            <MobileNav />
          </div>
        </div>
      </div>
    </header>
  );
}

export default NavMenu;
