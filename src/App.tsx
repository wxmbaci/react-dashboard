import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './layout'
import Dashboard from './pages/Dashboard'
import Monitor from './pages/Monitor'
import Users from './pages/Users'
import Settings from './pages/Settings'
import Colors from './pages/Colors'
import Typography from './pages/Typography'
import PageNotFound from './pages/PageNotFound'
import AccordionPage from './pages/base/Accordion'
import BreadcrumbPage from './pages/base/Breadcrumb'
import CalendarPage from './pages/base/Calendar'
import CardsPage from './pages/base/Cards'
import VirtualScrollerPage from './pages/base/VirtualScroller'
import CarouselPage from './pages/base/Carousel'
import CollapsePage from './pages/base/Collapse'
import ListGroupPage from './pages/base/ListGroup'
import NavsTabsPage from './pages/base/NavsTabs'
import PaginationPage from './pages/base/Pagination'
import PlaceholdersPage from './pages/base/Placeholders'
import PopoversPage from './pages/base/Popovers'
import ProgressPage from './pages/base/Progress'
import SmartPaginationPage from './pages/base/SmartPagination'
import SmartTablePage from './pages/base/SmartTable'
import SpinnersPage from './pages/base/Spinners'
import TablesPage from './pages/base/Tables'
import TabsPage from './pages/base/Tabs'
import TooltipsPage from './pages/base/Tooltips'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="monitor" element={<Monitor />} />
          <Route path="users" element={<Users />} />
          <Route path="settings" element={<Settings />} />
          <Route path="colors" element={<Colors />} />
          <Route path="typography" element={<Typography />} />
          import AccordionPage from "./pages/base/Accordion";
          import BreadcrumbPage from "./pages/base/Breadcrumb";
          import CalendarPage from "./pages/base/Calendar";
          import CardsPage from "./pages/base/Cards";
          import CarouselPage from "./pages/base/Carousel";
          import CollapsePage from "./pages/base/Collapse";
          import ListGroupPage from "./pages/base/ListGroup";
          import NavsTabsPage from "./pages/base/NavsTabs";
          import PaginationPage from "./pages/base/Pagination";
          import PlaceholdersPage from "./pages/base/Placeholders";
          import PopoversPage from "./pages/base/Popovers";
          import ProgressPage from "./pages/base/Progress";
          import SmartPaginationPage from "./pages/base/SmartPagination";
          import SmartTablePage from "./pages/base/SmartTable";
          import SpinnersPage from "./pages/base/Spinners";
          import TablesPage from "./pages/base/Tables";
          import TabsPage from "./pages/base/Tabs";
          import TooltipsPage from "./pages/base/Tooltips";
          import VirtualScrollerPage from "./pages/base/VirtualScroller";

          <Route path="/base/accordion" element={<AccordionPage />} />
          <Route path="/base/breadcrumb" element={<BreadcrumbPage />} />
          <Route path="/base/calendar" element={<CalendarPage />} />
          <Route path="/base/cards" element={<CardsPage />} />
          <Route path="/base/carousel" element={<CarouselPage />} />
          <Route path="/base/collapse" element={<CollapsePage />} />
          <Route path="/base/list-group" element={<ListGroupPage />} />
          <Route path="/base/navs-tabs" element={<NavsTabsPage />} />
          <Route path="/base/pagination" element={<PaginationPage />} />
          <Route path="/base/placeholders" element={<PlaceholdersPage />} />
          <Route path="/base/popovers" element={<PopoversPage />} />
          <Route path="/base/progress" element={<ProgressPage />} />
          <Route path="/base/smart-pagination" element={<SmartPaginationPage />} />
          <Route path="/base/smart-table" element={<SmartTablePage />} />
          <Route path="/base/spinners" element={<SpinnersPage />} />
          <Route path="/base/tables" element={<TablesPage />} />
          <Route path="/base/tabs" element={<TabsPage />} />
          <Route path="/base/tooltips" element={<TooltipsPage />} />
          <Route path="/base/virtual-scroller" element={<VirtualScrollerPage />} />

          <Route path="*" element={<PageNotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
