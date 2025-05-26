import Link from "next/link";
// import "./style.css";

import Image from "next/image";

function PR_Header() {
  //   console.log("PR_Header styles", styles.valueOf());
  return (
    <>
      <header>
        <nav className="navbar">
          <div className="left-side-container flex items-center">
            {/* <!-- Logo --> */}
            <div className="logo">
              <Link href="/">
                {/* <img src="logo.png" alt="Procurement Resource Logo" /> */}
                <Image
                  src="window.svg"
                  width={43}
                  height={43}
                  alt="Procurement Resource Logo"
                />
              </Link>
            </div>

            {/* <!-- Navigation Links --> */}
            <ul className="nav-links">
              <li>
                <a href="/procurement-tools">Procurement Tools</a>
              </li>
              <li>
                <a href="/industries">Industries</a>
              </li>
              <li>
                <a href="/services">Services</a>
              </li>
              <li>
                <a href="/market-insights">Market Insights</a>
              </li>
            </ul>
          </div>

          <div className="right-side-container flex items-center">
            {/* <!-- Right Side Icons --> */}
            <div className="nav-icons">
              <a href="https://www.linkedin.com" aria-label="LinkedIn">
                {/* <img src="linkedin-icon.svg" alt="LinkedIn" /> */}
              </a>
              <button aria-label="Call Support">
                {/* <img src="call-icon.svg" alt="Call" /> */}
              </button>
              <button aria-label="Toggle Theme">
                {/* <img src="theme-toggle-icon.svg" alt="Theme Toggle" /> */}
              </button>
              <div className="language-selector">
                <label htmlFor="language" className="visually-hidden">
                  Select Language
                </label>
                <select id="language" name="language">
                  <option value="en">EN</option>
                  {/* <!-- Add other languages here --> */}
                </select>
              </div>
              <button aria-label="Search">
                {/* <img src="search-icon.svg" alt="Search" /> */}
              </button>
            </div>

            {/* <!-- Login Button --> */}
            <div className="login-button">
              <a href="/login" className="btn btn-login">
                Login
              </a>
            </div>
          </div>
        </nav>
      </header>
    </>
  );
}

export default PR_Header;
