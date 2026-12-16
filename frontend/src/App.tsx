import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import SiteLayout from "./components/SiteLayout";
import HomePage from "./pages/HomePage";
import { AboutPage, ContactPage, IndustriesPage, InsightsPage, NotFoundPage, PrivacyPage, ProjectsPage, TermsPage } from "./pages/GeneralPages";
import HrWorkforceSystemsPage from "./pages/HrWorkforceSystemsPage";
import { ServicePage, SolutionsPage } from "./pages/ServicePages";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname]);

  return null;
}

function PageMetadata() {
  const { pathname } = useLocation();

  useEffect(() => {
    const pages: Record<string, { title: string; description: string }> = {
      "/": {
        title: "Baffy's Computer Solutions | Digital Solutions in Lesotho",
        description: "Baffy's Computer Solutions helps people and organisations build digital capability, improve operations and strengthen digital safety.",
      },
      "/about": {
        title: "About BCS | Baffy's Computer Solutions",
        description: "Learn about Baffy's Computer Solutions and its people-first focus on digital solutions, technology skills and responsible cybersecurity.",
      },
      "/solutions": {
        title: "Digital Solutions | Baffy's Computer Solutions",
        description: "Explore practical digital solutions, software, training and cybersecurity support from Baffy's Computer Solutions.",
      },
      "/solutions/systems-software": {
        title: "Systems & Software | Baffy's Computer Solutions",
        description: "Plan practical websites, web applications, portals, databases and workflow improvements with Baffy's Computer Solutions.",
      },
      "/solutions/hr-workforce-management": {
        title: "Custom HR & Workforce Management Systems | Baffy's Computer Solutions",
        description: "Explore 67 custom HR, employee and workforce management system options, indicative Lesotho Loti starting estimates, delivery stages and security considerations.",
      },
      "/training-consultancy": {
        title: "Digital Skills Training & Consultancy | Baffy's Computer Solutions",
        description: "Explore practical digital-skills training, cybersecurity awareness and technology consultancy for teams and organisations in Lesotho.",
      },
      "/cybersecurity": {
        title: "Website Penetration Testing & Cyber Awareness | Baffy's Computer Solutions",
        description: "Learn about authorised website and web-application penetration testing, security reporting and practical cybersecurity awareness. Written permission is required.",
      },
      "/it-support": {
        title: "IT Support | Baffy's Computer Solutions",
        description: "Explore practical IT diagnostics, maintenance and support, subject to confirmed scope and availability.",
      },
      "/industries": {
        title: "Who We Serve | Baffy's Computer Solutions",
        description: "Explore how digital solutions, training and security can support schools, businesses, institutions and professionals.",
      },
      "/projects": {
        title: "Our Work | Baffy's Computer Solutions",
        description: "Project case studies will be published when details are verified and permissions are confirmed.",
      },
      "/insights": {
        title: "Insights | Baffy's Computer Solutions",
        description: "Reviewed guidance on digital transformation, systems, cybersecurity and digital skills is coming soon.",
      },
      "/contact": {
        title: "Contact | Baffy's Computer Solutions",
        description: "Share what you are hoping to achieve and start a conversation with Baffy's Computer Solutions.",
      },
      "/privacy-policy": {
        title: "Privacy | Baffy's Computer Solutions",
        description: "Read about the current privacy behaviour of the Baffy's Computer Solutions website preview.",
      },
      "/terms": {
        title: "Terms | Baffy's Computer Solutions",
        description: "Review draft terms for the Baffy's Computer Solutions website preview.",
      },
    };
    const page = pages[pathname] ?? {
      title: "Page not found | Baffy's Computer Solutions",
      description: "The requested page could not be found. Return to Baffy's Computer Solutions homepage.",
    };
    document.title = page.title;
    document.querySelector<HTMLMetaElement>('meta[name="description"]')?.setAttribute("content", page.description);
    document.querySelector<HTMLMetaElement>('meta[property="og:title"]')?.setAttribute("content", page.title);
    document.querySelector<HTMLMetaElement>('meta[property="og:description"]')?.setAttribute("content", page.description);
    document.querySelector<HTMLMetaElement>('meta[property="og:url"]')?.setAttribute("content", `https://baffy.vercel.app${pathname}`);
    document.querySelector<HTMLMetaElement>('meta[name="twitter:title"]')?.setAttribute("content", page.title);
    document.querySelector<HTMLMetaElement>('meta[name="twitter:description"]')?.setAttribute("content", page.description);
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    canonical?.setAttribute("href", `https://baffy.vercel.app${pathname === "/" ? "/" : pathname}`);
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <PageMetadata />
      <Routes>
        <Route element={<SiteLayout />}>
          <Route element={<HomePage />} index />
          <Route element={<AboutPage />} path="about" />
          <Route element={<SolutionsPage />} path="solutions" />
          <Route element={<ServicePage service="systems" />} path="solutions/systems-software" />
          <Route element={<HrWorkforceSystemsPage />} path="solutions/hr-workforce-management" />
          <Route element={<ServicePage service="training" />} path="training-consultancy" />
          <Route element={<ServicePage service="cybersecurity" />} path="cybersecurity" />
          <Route element={<ServicePage service="support" />} path="it-support" />
          <Route element={<IndustriesPage />} path="industries" />
          <Route element={<ProjectsPage />} path="projects" />
          <Route element={<InsightsPage />} path="insights" />
          <Route element={<ContactPage />} path="contact" />
          <Route element={<PrivacyPage />} path="privacy-policy" />
          <Route element={<TermsPage />} path="terms" />
          <Route element={<NotFoundPage />} path="*" />
        </Route>
      </Routes>
    </>
  );
}
