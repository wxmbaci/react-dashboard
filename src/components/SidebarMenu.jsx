// src/components/SidebarMenu.jsx
import { Link, useLocation } from "react-router-dom";
import { ExternalLink, Sun, Moon, PanelRightOpen, PanelLeftOpen, ChevronDown, ChevronRight } from "lucide-react";
import { menuSections } from "../config/menuSections";
import { useState } from "react";

export default function SidebarMenu({
  isOpen,
  setIsOpen,
  theme,
  toggleTheme,
  isDesktop,
  showLabels,
  setShowLabels,
}) {
  const location = useLocation();
  const [openGroups, setOpenGroups] = useState({}); // 记录展开的子菜单

  const handleNavigate = () => {
    if (!isDesktop) setIsOpen(false);
  };

  const isActive = (path) => {
    if (path === "/" && location.pathname === "/") return true;
    if (path !== "/" && location.pathname.startsWith(path)) return true;
    return false;
  };

  const toggleShowLabels = () => {
    setShowLabels((prev) => {
      localStorage.setItem("sidebar-showLabels", !prev);
      return !prev;
    });
  };

  const toggleGroup = (key) => {
    setOpenGroups((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const sidebarWidth = isDesktop ? (showLabels ? "w-64" : "w-16") : "w-64";
  const textVisible = showLabels || !isDesktop;

  const linkClass = (active) =>
    `flex items-center ${textVisible ? "gap-3 justify-start" : "justify-center"} px-3 py-2.5 rounded-md transition-all duration-200 text-sm ${
      active
        ? "bg-accent text-accent-content shadow-sm"
        : "text-neutral-content/90 hover:bg-neutral-content/10 hover:text-neutral-content"
    }`;

  return (
    <aside
      className={`fixed inset-y-0 left-0 z-40 bg-neutral text-neutral-content shadow-xl transform transition-all duration-300 will-change-transform ${sidebarWidth} ${
        isOpen ? "translate-x-0" : "-translate-x-full"
      }`}
      aria-hidden={!isOpen}
    >
      <div className="h-full flex flex-col">
        {/* Header */}
        <div className="flex items-center gap-2 p-4 border-b border-neutral-content/10">
          <div className="w-8 h-8 bg-accent rounded flex items-center justify-center">
            <span className="text-accent-content font-bold text-sm">C</span>
          </div>
          {textVisible && (
            <h1 className="text-sm font-bold transition-all duration-300">
              <span className="text-accent">REACT.JS</span>
            </h1>
          )}
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-2 space-y-1 overflow-y-auto">
          {menuSections.map((section, idx) => (
            <div key={idx}>
              {/* 单项 */}
              {section.type === "single" && (
                <Link
                  to={section.item.path}
                  onClick={handleNavigate}
                  className={linkClass(isActive(section.item.path))}
                >
                  <div className="flex-shrink-0 opacity-75">{section.item.icon}</div>
                  {textVisible && <span className="flex-1 font-medium">{section.item.label}</span>}
                  {textVisible && section.item.badge && (
                    <span
                      className={`badge badge-xs px-2 py-1 text-[10px] font-bold ${
                        section.item.badge.type === "info"
                          ? "bg-info text-info-content"
                          : section.item.badge.type === "error"
                          ? "bg-error text-error-content"
                          : "bg-neutral-content text-neutral"
                      }`}
                    >
                      {section.item.badge.text}
                    </span>
                  )}
                </Link>
              )}

              {/* 分组 */}
              {section.type === "group" && (
                <div className="mt-6 first:mt-2">
                  {textVisible && (
                    <div className="px-3 py-2 text-xs font-bold text-neutral-content/60 uppercase tracking-wider">
                      {section.title}
                    </div>
                  )}
                  <div className="space-y-1">
                    {section.items.map((item, index) => (
                      <div key={index}>
                        {/* 有子菜单 */}
                        {item.children ? (
                          <div>
                            <button
                              type="button"
                              onClick={() => toggleGroup(item.path)}
                              className={`${linkClass(isActive(item.path))} w-full justify-between`}
                            >
                              <div className="flex items-center gap-3">
                                <div className="flex-shrink-0 opacity-75">{item.icon}</div>
                                {textVisible && <span className="flex-1 font-medium">{item.label}</span>}
                              </div>
                              {textVisible && (
                                <span className="flex-shrink-0 opacity-50">
                                  {openGroups[item.path] ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                                </span>
                              )}
                            </button>
                            {openGroups[item.path] && (
                              <div className="pl-5 space-y-1 mt-1">
                                {item.children.map((child, ci) => (
                                  <Link
                                    key={ci}
                                    to={child.path}
                                    onClick={handleNavigate}
                                    className={linkClass(isActive(child.path))}
                                  >
                                    <div className="flex-shrink-0 opacity-75">{child.icon}</div>
                                    {textVisible && <span className="flex-1 font-medium">{child.label}</span>}
                                  </Link>
                                ))}
                              </div>
                            )}
                          </div>
                        ) : (
                          <Link
                            to={item.path}
                            onClick={handleNavigate}
                            className={linkClass(isActive(item.path))}
                          >
                            <div className="flex-shrink-0 opacity-75">{item.icon}</div>
                            {textVisible && <span className="flex-1 font-medium">{item.label}</span>}
                            {textVisible && item.badge && (
                              <span
                                className={`badge badge-xs px-2 py-1 text-[10px] font-bold ${
                                  item.badge.type === "info"
                                    ? "bg-info text-info-content"
                                    : item.badge.type === "error"
                                    ? "bg-error text-error-content"
                                    : "bg-neutral-content text-neutral"
                                }`}
                              >
                                {item.badge.text}
                              </span>
                            )}
                          </Link>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* Bottom */}
        <div className="p-2 border-t border-neutral-content/10 space-y-1">
          {/* 主题切换 */}
          <button
            onClick={toggleTheme}
            className="flex items-center gap-3 px-3 py-2 rounded-md transition-all duration-200 hover:bg-neutral-content/10 text-neutral-content/90 w-full text-sm"
          >
            <div className="flex-shrink-0 opacity-75">{theme === "light" ? <Moon size={16} /> : <Sun size={16} />}</div>
            {textVisible && <span className="font-medium">{theme === "light" ? "Dark Mode" : "Light Mode"}</span>}
          </button>

          {/* 图标/文字切换，仅桌面端 */}
          {isDesktop && (
            <button
              onClick={toggleShowLabels}
              className="flex items-center gap-3 px-3 py-2 rounded-md transition-all duration-200 hover:bg-neutral-content/10 text-neutral-content/90 w-full text-sm"
            >
              <div className="flex-shrink-0 opacity-75">
                {showLabels ? <PanelRightOpen size={16} /> : <PanelLeftOpen size={16} />}
              </div>
              {textVisible && <span className="font-medium">only icons</span>}
            </button>
          )}
        </div>
      </div>
    </aside>
  );
}
