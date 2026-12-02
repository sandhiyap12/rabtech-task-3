import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import MainContent from "./components/MainContent";

function App() {
  return (
    <>
      <Header />
      <div className="layout">
        <Sidebar />
        <MainContent />
      </div>
    </>
  );
}

export default App;
