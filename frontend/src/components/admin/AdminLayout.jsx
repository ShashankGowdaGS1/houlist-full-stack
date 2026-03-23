import { useState } from "react";
import Sidebar from "./Sidebar";

import DashboardHome from "./DashboardHome";
import PropertiesSection from "./PropertiesSection";
import BlogSection from "./BlogSection";
import GallerySection from "./GallerySection";

export default function AdminLayout() {
  const [activeTab, setActiveTab] = useState("Dashboard");

  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/";
  };

  // ✅ Dynamic content
  const renderContent = () => {
    switch (activeTab) {
      case "Dashboard":
        return <DashboardHome />;
      case "Properties":
        return <PropertiesSection />;
      case "Blog":
        return <BlogSection />;
      case "Gallery":
        return <GallerySection />;
      default:
        return <DashboardHome />;
    }
  };

  return (
    <div className="flex min-h-screen bg-[var(--color-background)]">
      
      {/* SIDEBAR */}
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onLogout={handleLogout}
      />

      {/* CONTENT */}
      <div className="flex-1 ml-16 lg:ml-64 p-4 transition-all duration-300">
        {renderContent()}
      </div>
    </div>
  );
}