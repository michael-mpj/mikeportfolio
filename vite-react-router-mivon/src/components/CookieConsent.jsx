import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const COOKIE_CONSENT_KEY = "cookie-consent-accepted";

export function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const accepted = window.localStorage.getItem(COOKIE_CONSENT_KEY) === "true";
    setVisible(!accepted);
  }, []);

  const acceptCookies = () => {
    window.localStorage.setItem(COOKIE_CONSENT_KEY, "true");
    setVisible(false);
  };

  if (!visible) {
    return null;
  }

  return (
    <div
      id="cookie-consent"
      className="alert alert-dark alert-dismissible fade show d-flex align-items-center justify-content-between gap-3 pe-5 position-fixed bottom-0 end-0 m-3 shadow"
      role="region"
      aria-label="Cookie consent banner"
    >
      <button
        type="button"
        className="btn-close btn-close-white"
        aria-label="Dismiss cookie consent banner"
        onClick={() => setVisible(false)}
      ></button>
      <div className="small mb-0">
        We use cookies to improve your experience on our website. By browsing this website, you
        agree to our use of cookies and to our{" "}
        <Link className="text-white border-bottom" to="/policy/privacy">
          Privacy Notice
        </Link>{" "}
        and{" "}
        <Link className="text-white border-bottom" to="/policy/terms">
          Terms of Use
        </Link>
      </div>
      <button
        id="accept-cookies"
        className="btn btn-sm btn-light text-dark flex-shrink-0"
        type="button"
        onClick={acceptCookies}
      >
        Accept Cookies
      </button>
    </div>
  );
}
