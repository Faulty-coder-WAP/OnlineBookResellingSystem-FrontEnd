import { Route, Routes } from "react-router-dom";
import NavBar from "./Components/NavBar/NavBar";
import About from "./Components/About/About";
import Home from "./Components/Home/Home";
import Sell from "./Components/Sell/Sell";
import Buy from "./Components/Buy/Buy";
import Footer from "./Components/Footer/Footer";
import Profile from "./Components/profile/Profile.Jsx";

function App() {
  return (
    <>
      <div className="app">
        <nav className="nav">
          <NavBar />
        </nav>
        <main>
          <Routes>
            <Route path="/about" element={<About />} />
            <Route path="/" element={<Home />} />
            <Route path="/sell" element={<Sell />} />
            <Route path="/buy" element={<Buy />} />
            <Route path="/profile" element={<Profile />} />
          </Routes>
        </main>
        <footer className="bottom">
          <Footer />
        </footer>
      </div>
    </>
  );
}

export default App;
