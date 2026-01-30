import { Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";

import Home from "./Components/Home";
import About from "./Components/Pages/About";
// import ChitPlans from "./pages/ChitPlans";
// import FAQs from "./pages/FAQs";
import Footer from "./Components/Footer";
import ContactUs from "./Components/ContactUs";
import PayInstallments from "./Components/Pages/PayInstallments";
import ChitPlans from "./Components/Pages/ChitPlans";
import FAQs from "./Components/Pages/FAQs";
import Media from "./Components/Pages/Media";
import Login from "./Components/Pages/LogIn";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/chit-plans" element={<ChitPlans />} />
        <Route path="/faq" element={<FAQs />} />
         <Route path="/media" element={<Media />} />
        <Route path="/contact" element={<ContactUs />} /> 
        <Route path="/pay-installments" element={<PayInstallments />} />
          <Route path="/login" element={<Login />} />
      </Routes>
      <Footer/>
    </>
  );
}

export default App;
