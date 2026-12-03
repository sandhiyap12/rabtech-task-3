
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import MainContent from "./components/MainContent";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Header />
      <div className="layout">
        <Sidebar />
        <MainContent />
      </div>
      <Footer />
    </>
  );
}

export default App;
