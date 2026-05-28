import { Outlet } from "react-router-dom";
import { Header } from "./Header";
import { PreLoader } from "../../components/PreLoader";
import { CookieConsent } from "../../components/CookieConsent";

export function RootLayout() {
  return (
    <div className="app-shell">
      <PreLoader />
      <Header />
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <main className="o-hidden">
            <Outlet />
          </main>
        </div>
      </div>
      <CookieConsent />
    </div>
  );
}
