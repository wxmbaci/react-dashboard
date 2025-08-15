// Layout.jsx
import { Outlet } from "react-router-dom";
import { useEffect, useState } from "react";
import SidebarMenu from "./components/SidebarMenu";
import Breadcrumbs from "./components/Breadcrumbs";
import { Menu, Sun, Moon } from "lucide-react";

export default function Layout() {
  const [isOpen, setIsOpen] = useState(true);
  const [isDesktop, setIsDesktop] = useState(true);
  const [theme, setTheme] = useState("light");
  const [showLabels, setShowLabels] = useState(true);

  // 屏幕尺寸检测
  useEffect(() => {
    const syncByWidth = () => {
      const desktop = window.innerWidth >= 1024;
      setIsDesktop(desktop);
      setIsOpen(desktop);
    };
    window.addEventListener("resize", syncByWidth);
    syncByWidth();
    return () => window.removeEventListener("resize", syncByWidth);
  }, []);

  // 初始化主题（优先 localStorage，没有则默认 light）
  useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved === "dark" || saved === "light") setTheme(saved);
    else setTheme("light");
  }, []);

  // 应用主题并持久化
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => setTheme((t) => (t === "light" ? "dark" : "light"));

  // 计算主区域 padding
  const getPadding = () => {
    if (!isDesktop || !isOpen) return "pl-0";
    return showLabels ? "pl-64" : "pl-16";
  };

  // 移动端 Esc 关闭
  useEffect(() => {
    if (!isDesktop && isOpen) {
      const onKeyDown = (e) => {
        if (e.key === "Escape") setIsOpen(false);
      };
      window.addEventListener("keydown", onKeyDown);
      return () => window.removeEventListener("keydown", onKeyDown);
    }
  }, [isDesktop, isOpen]);

  return (
    <div className={`h-screen bg-base-100 transition-all duration-300 ${getPadding()}`}>
      {/* Sidebar */}
      <SidebarMenu
        isOpen={isOpen}
        setIsOpen={setIsOpen}
        theme={theme}
        toggleTheme={toggleTheme}
        isDesktop={isDesktop}
        showLabels={showLabels}
        setShowLabels={setShowLabels}
      />

      {/* 移动端遮罩 */}
      {!isDesktop && isOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/40 backdrop-blur-[1px]"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* 主区域 */}
      <div className="flex flex-col h-full overflow-hidden relative z-0">
        <header
          className="bg-base-100 border-b border-base-300/50 px-4 sm:px-6 flex items-center justify-between shadow-sm transition-all duration-300"
          style={{ height: "48px" }}
        >
          <div className="flex items-center gap-3">
            {/* 侧边栏切换按钮 */}
            <button
              aria-label="切换侧边栏"
              className="btn btn-ghost btn-sm p-1"
              onClick={() => setIsOpen((v) => !v)}
            >
              <Menu size={16} />
            </button>
            <Breadcrumbs />
          </div>

          {/* Header 右侧主题切换 */}
          <button
            onClick={toggleTheme}
            className="btn btn-ghost btn-sm flex items-center gap-2 p-1"
          >
            {theme === "light" ? <Moon size={16} /> : <Sun size={16} />}
          </button>
        </header>

        <main className="flex-1 overflow-auto bg-base-50 transition-all duration-300">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
