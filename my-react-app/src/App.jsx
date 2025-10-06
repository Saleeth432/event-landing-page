import React from "react";
import CallToAction from "../components/CalltoAction";
import EventDetails from "../components/EventDetails";
import Footer from "../components/Footer";
import Header from "../components/Header";
import Schedule from "../components/Schedule";
import Speakers from "../components/Speakers";

function App() {
  return (
    <div className="App">
      <Header />
      <Speakers />
      <Schedule />
      <CallToAction />
      <Footer />
    </div>
  );
}

export default App;
