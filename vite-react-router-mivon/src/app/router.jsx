import { createBrowserRouter } from "react-router-dom";
import { RootLayout } from "./layouts/RootLayout";
import { TemplateLandingPage } from "../pages/templates/TemplateLandingPage";
import { TemplateViewerPage } from "../pages/templates/TemplateViewerPage";
import { HomeMainPage } from "../pages/homeMain/HomeMainPage";
import { AboutPage } from "../pages/about/AboutPage";
import { ProjectDetailsPage } from "../pages/projectDetails/ProjectDetailsPage";
import { ServicesPage } from "../pages/services/ServicesPage";
import { TeamPage } from "../pages/team/TeamPage";
import { PricingPage } from "../pages/pricing/PricingPage";
import { FaqsPage } from "../pages/faqs/FaqsPage";
import { ContactPage } from "../pages/contact/ContactPage";
import { BlogPage } from "../pages/blog/BlogPage";
import { BlogDetailsPage } from "../pages/blog/BlogDetailsPage";
import { PortfolioPage } from "../pages/portfolio/PortfolioPage";
import { PrivacyPage } from "../pages/policy/Privacy";
import { TermsPage } from "../pages/policy/Terms";
import { templateRoutes } from "./routes/routeConfig";

const viewerRoutes = templateRoutes
  .filter(
    (template) =>
      ![
        "/home/main",
        "/pages/about",
        "/pages/services",
        "/pages/team",
        "/pages/pricing",
        "/pages/faqs",
        "/pages/contact",
        "/blog",
        "/blog/details",
        "/portfolio/parallax-slider",
        "/portfolio/carousel",
        "/portfolio/parallax",
        "/portfolio/cards",
        "/portfolio/elegant",
        "/portfolio/interactive",
        "/portfolio/grid",
        "/portfolio/gallery",
        "/portfolio/project-details",
      ].includes(template.path),
  )
  .map((template) => ({
    path: template.path,
    element: <TemplateViewerPage template={template} />,
  }));

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      {
        index: true,
        element: <TemplateLandingPage />,
      },
      {
        path: "/home/main",
        element: <HomeMainPage />,
      },
      {
        path: "/pages/about",
        element: <AboutPage />,
      },
      {
        path: "/pages/services",
        element: <ServicesPage />,
      },
      {
        path: "/pages/team",
        element: <TeamPage />,
      },
      {
        path: "/pages/pricing",
        element: <PricingPage />,
      },
      {
        path: "/pages/faqs",
        element: <FaqsPage />,
      },
      {
        path: "/pages/contact",
        element: <ContactPage />,
      },
      {
        path: "/blog",
        element: <BlogPage />,
      },
      {
        path: "/blog/details",
        element: <BlogDetailsPage />,
      },
      {
        path: "/portfolio/parallax-slider",
        element: <PortfolioPage />,
      },
      {
        path: "/portfolio/carousel",
        element: <PortfolioPage />,
      },
      {
        path: "/portfolio/parallax",
        element: <PortfolioPage />,
      },
      {
        path: "/portfolio/cards",
        element: <PortfolioPage />,
      },
      {
        path: "/portfolio/elegant",
        element: <PortfolioPage />,
      },
      {
        path: "/portfolio/interactive",
        element: <PortfolioPage />,
      },
      {
        path: "/portfolio/grid",
        element: <PortfolioPage />,
      },
      {
        path: "/portfolio/gallery",
        element: <PortfolioPage />,
      },
      {
        path: "/portfolio/project-details",
        element: <ProjectDetailsPage />,
      },
      {
        path: "/policy/privacy",
        element: <PrivacyPage />,
      },
      {
        path: "/policy/terms",
        element: <TermsPage />,
      },
      ...viewerRoutes,
    ],
  },
]);
