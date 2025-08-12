import React from "react";
import { ThemeProvider } from "next-themes";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Login from "./pages/Login";
import HeroSection from "./pages/student/HeroSection";
import Courses from "./pages/student/Courses";
import Settings from "./components/Settings";
import Footer from "./components/Footer";

// Admin pages
import Admin from "./pages/admin/Admin";
import Dashboard from "./pages/admin/Dashboard";
import UserManagement from "./pages/admin/User-mangement";
import CourseManagement from "./pages/admin/Coursemangement";
import OrderPayment from "./pages/admin/order-payments";
import InstructorManagement from "./pages/admin/Intructor";
import Reports from "./pages/admin/Reports";
import SiteSettings from "./pages/admin/Sitesettings";
import Support from "./pages/admin/Support"
import ContentModeration from "./pages/admin/Content";
import Security from "./pages/admin/Security";
import CreateCourse from "./pages/admin/Create-course";

function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route
              path="/"
              element={
                <>
                  <HeroSection />
                  <Courses />
                </>
              }
            />
            <Route path="/login" element={<Login />} />
            <Route path="/settings" element={<Settings />} />

            {/* Admin main panel */}
            <Route path="/admin" element={<Admin />} />

            {/* Admin sub-pages */}
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/user-management" element={<UserManagement />} />
            <Route path="/course-management" element={<CourseManagement />} />
            <Route path="/order-payment" element={<OrderPayment />} />
            <Route path="/instructor-management" element={<InstructorManagement />} />
            <Route path="/reports-analytics" element={<Reports />} />
            <Route path="/site-settings" element={<SiteSettings />} />
            <Route path="/support-feedback" element={<Support />} />
            <Route path="/content-moderation" element={<ContentModeration />} />
            <Route path="/security" element={<Security />} />
            <Route path="/create-course" element={<CreateCourse />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  );
}

export default App;
