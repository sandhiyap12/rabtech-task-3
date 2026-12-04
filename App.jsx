
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import MainContent from "./components/MainContent";
import Footer from "./components/Footer";
import Users from "./components/Users";
import Reports from "./components/Reports";
import Settings from "./components/Settings";

function App() {
  return (
    <BrowserRouter>
      <Header />

      <div className="layout">
        <Sidebar />

        <Routes>
          <Route path="/" element={<MainContent />} />
          <Route path="/users" element={<Users />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </div>

      <Footer />
    </BrowserRouter>
  );
}

export default App;
