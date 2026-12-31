import { Link, Outlet } from "@tanstack/react-router";

import "@fontsource/source-serif-4/400.css";
import "@fontsource/source-serif-4/600.css";
import "@fontsource/noto-serif-sc/400.css";
import "@fontsource/noto-serif-sc/600.css";

import { SITE_NAME } from "@/content/site";
import "./site.css";

const NAV_ITEMS = [
  { to: "/", label: "Home", exact: true },
  { to: "/posts/", label: "Posts", exact: false },
  { to: "/about/", label: "About", exact: false },
] as const;

/**
 * Shared page frame: top navigation, the centred main column and the footer.
 * Every route renders inside it (see src/routes/__root.tsx), so the header and
 * footer exist once for the whole site.
 */
export function SiteLayout() {
  return (
    <div className="site">
      <a className="skip-link" href="#main-content">
        跳到正文
      </a>

      <header className="site-head">
        <div className="page site-head__inner">
          <Link className="brand" to="/" aria-label="回到首页">
            <span className="brand__name">{SITE_NAME}</span>
          </Link>
          <nav className="site-nav" aria-label="主导航">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                activeOptions={{ exact: item.exact }}
                activeProps={{ className: "is-active" }}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>

      <main id="main-content" className="page site-main">
        <Outlet />
      </main>

      <footer className="site-foot">
        <div className="page site-foot__inner">
          <p className="site-foot__name">{`© 2026 ${SITE_NAME}`}</p>
        </div>
      </footer>
    </div>
  );
}
