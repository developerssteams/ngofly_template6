import { Link } from "react-router-dom";
import { NavA, LoginLink } from "./NavLinks";

export default function Header() {
  return (
    <header className="n-hd">
      <div className="w n-in">
        <Link to="/" className="n-logo">
          <svg viewBox="0 0 44 44" aria-hidden="true">
            <rect x="6" y="14" width="26" height="22" rx="4" fill="#3B2A20"></rect>
            <path d="M32 18h4a5 5 0 0 1 0 10h-4" fill="none" stroke="#3B2A20" strokeWidth="3"></path>
            <path
              d="M13 9c-2 3 2 4 0 7M20 8c-2 3 2 4 0 8"
              stroke="#7CC6E8"
              strokeWidth="2.4"
              fill="none"
              strokeLinecap="round"
            ></path>
          </svg>
          Umang Care
        </Link>
        <nav>
          <NavA to="/">Home</NavA>
          <NavA to="/about">About Us</NavA>
          <NavA to="/campaigns">Campaigns</NavA>
          <NavA to="/gallery">Gallery</NavA>
          <NavA to="/documents">Documents</NavA>
          <NavA to="/contact">Contact</NavA>
        </nav>
        <LoginLink className="n-lg">Login</LoginLink>
        <Link to="/campaigns" className="n-btn s">
          Donate Now
        </Link>
      </div>
    </header>
  );
}
