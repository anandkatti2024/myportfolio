"use client";
import { useState } from "react";
import Link from "next/link";
import "../app/styles/navbar.css";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="nav-container">
        <h2 className="nav-logo">Anand.Dev</h2>

        {/* Hamburger Button */}
        <div className="hamburger" onClick={() => setOpen(!open)}>
          <span className={open ? "line open" : "line"}></span>
          <span className={open ? "line open" : "line"}></span>
          <span className={open ? "line open" : "line"}></span>
        </div>

        {/* Nav Links */}
        <ul className={open ? "nav-links open" : "nav-links"}>
          <li><Link href="/">Home</Link></li>
          <li><Link href="/about">About</Link></li>
          <li><Link href="/project">Projects</Link></li>
          <li><Link href="/contact">Contact</Link></li>
        </ul>
      </div>
    </nav>
  );
}
