
import type { RouteObject } from "react-router-dom";
import NotFound from "../pages/NotFound";
import Home from "../pages/home/page";
import ProgramsPage from "../pages/programs/page";
import AchievementsPage from "../pages/achievements/page";
import FAQPage from "../pages/faq/page";
import SupportPage from "../pages/support/page";
import CompanyPage from "../pages/company/page";

const routes: RouteObject[] = [
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/programs",
    element: <ProgramsPage />,
  },
  {
    path: "/achievements",
    element: <AchievementsPage />,
  },
  {
    path: "/faq",
    element: <FAQPage />,
  },
  {
    path: "/support",
    element: <SupportPage />,
  },
  {
    path: "/company",
    element: <CompanyPage />,
  },
  {
    path: "*",
    element: <NotFound />,
  },
];

export default routes;
