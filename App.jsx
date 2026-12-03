
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import MainContent from "./components/MainContent";
import Footer from "./components/Footer";
import Users from "./components/Users";
import Reports from "./components/Reports";
import Settings from "./components/Settings";

function App() {
  const path = window.location.pathname.replace(".html", "");

  let page = <MainContent />;

  if (path === "/users") {
    page = <Users />;
  } else if (path === "/reports") {
    page = <Reports />;
  } else if (path === "/settings") {
    page = <Settings />;
  }

  return (
    <>
      <Header />
      <div className="layout">
        <Sidebar />
        {page}
      </div>
      <Footer />
    </>
  );
}

export default App;
