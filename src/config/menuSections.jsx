// src/config/menuSections.jsx
import {
  LayoutDashboard,
  Palette,
  Type,
  Square,
  MousePointer,
  Search,
  CheckSquare,
  Calendar,
  Settings,
  LayoutList,
  Layers,
  CheckCircle,
  Archive,
  Grid,
  List,
  Book,
  FileText,
  PieChart,
  Table,
  Activity,
  Coffee
} from "lucide-react";

export const menuSections = [
  // 单项
  {
    type: "single",
    item: {
      path: "/",
      label: "Dashboard",
      icon: <LayoutDashboard size={16} />,
      badge: { text: "NEW", type: "info" },
    },
  },

  // THEME
  {
    type: "group",
    title: "THEME",
    key: "theme",
    items: [
      { path: "/colors", label: "Colors", icon: <Palette size={16} /> },
      { path: "/typography", label: "Typography", icon: <Type size={16} /> },
    ],
  },

  // COMPONENTS
  {
    type: "group",
    title: "COMPONENTS",
    key: "components",
    items: [
      {
        path: "/base",
        label: "Base",
        icon: <Square size={16} />,
        children: [
          { path: "/base/accordion", label: "Accordion", icon: <LayoutList size={16} /> },
          { path: "/base/breadcrumb", label: "Breadcrumb", icon: <Layers size={16} /> },
          { path: "/base/calendar", label: "Calendar", icon: <Calendar size={16} /> },
          { path: "/base/cards", label: "Cards", icon: <CheckCircle size={16} /> },
          { path: "/base/carousel", label: "Carousel", icon: <Archive size={16} /> },
          { path: "/base/collapse", label: "Collapse", icon: <Grid size={16} /> },
          { path: "/base/list-group", label: "List Group", icon: <List size={16} /> },
          { path: "/base/navs-tabs", label: "Navs & Tabs", icon: <Book size={16} /> },
          { path: "/base/pagination", label: "Pagination", icon: <FileText size={16} /> },
          { path: "/base/placeholders", label: "Placeholders", icon: <Layers size={16} /> },
          { path: "/base/popovers", label: "Popovers", icon: <PieChart size={16} /> },
          { path: "/base/progress", label: "Progress", icon: <Activity size={16} /> },
          { path: "/base/smart-pagination", label: "Smart Pagination", icon: <Table size={16} /> },
          { path: "/base/smart-table", label: "Smart Table", icon: <Table size={16} /> },
          { path: "/base/spinners", label: "Spinners", icon: <Coffee size={16} /> },
          { path: "/base/tables", label: "Tables", icon: <Table size={16} /> },
          { path: "/base/tabs", label: "Tabs", icon: <Book size={16} /> },
          { path: "/base/tooltips", label: "Tooltips", icon: <Layers size={16} /> },
          { path: "/base/virtual-scroller", label: "Virtual Scroller", icon: <Activity size={16} /> },
        ],
      },
      {
        path: "/buttons",
        label: "Buttons",
        icon: <MousePointer size={16} />,
      },
    ],
  },

  // FORMS
  {
    type: "group",
    title: "FORMS",
    key: "forms",
    items: [
      { path: "/autocomplete", label: "Autocomplete", icon: <Search size={16} />, badge: { text: "PRO", type: "error" }, external: true },
      { path: "/users", label: "Users & Radios", icon: <CheckSquare size={16} /> },
      { path: "/monitor", label: "Monitor", icon: <Calendar size={16} />, badge: { text: "PRO", type: "error" }, external: true },
    ],
  },

  // EXTRAS
  {
    type: "group",
    title: "EXTRAS",
    key: "extras",
    items: [
      { path: "/settings", label: "Settings", icon: <Settings size={16} /> },
    ],
  },
];

// 扁平化路径映射，便于 Breadcrumbs 使用
export const pathLabelMap = (() => {
  const map = {};
  menuSections.forEach((section) => {
    if (section.type === "single") {
      map[section.item.path] = section.item.label;
    } else if (section.type === "group") {
      section.items.forEach((item) => {
        map[item.path] = item.label;
        if (item.children) {
          item.children.forEach((child) => {
            map[child.path] = child.label;
          });
        }
      });
    }
  });
  return map;
})();
