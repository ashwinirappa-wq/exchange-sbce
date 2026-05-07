import { BrowserRouter, Routes, Route } from "react-router-dom";
import { NavSidebar } from "@/components/nav-sidebar";
import SocialEngine from "@/pages/SocialEngine";
import BlogEngine from "@/pages/BlogEngine";
import Settings from "@/pages/Settings";

export default function App() {
  return (
    <BrowserRouter>
      <div className="flex h-screen bg-background font-sans text-foreground">
        {/* Background gradient */}
        <div
          className="pointer-events-none fixed inset-0 z-0"
          style={{
            background: `
              radial-gradient(ellipse at 50% 0%, rgba(146,209,255,0.06) 0%, transparent 45%),
              radial-gradient(ellipse at 80% 30%, rgba(146,209,255,0.03) 0%, transparent 35%),
              radial-gradient(ellipse at 20% 25%, rgba(146,209,255,0.02) 0%, transparent 30%)
            `,
          }}
        />

        {/* Sidebar */}
        <NavSidebar />

        {/* Main content */}
        <main className="relative z-10 flex-1 overflow-y-auto">
          <div className="mx-auto max-w-[1100px] px-8 py-8">
            <Routes>
              <Route path="/" element={<SocialEngine />} />
              <Route path="/blog" element={<BlogEngine />} />
              <Route path="/settings" element={<Settings />} />
            </Routes>
          </div>
        </main>
      </div>
    </BrowserRouter>
  );
}
