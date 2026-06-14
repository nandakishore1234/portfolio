import Hero from "../components/Hero";
import Navbar from "../components/Navbar";
import CustomCursor from "../components/CustomCursor";

function Home() {
  return (
    <>
      <CustomCursor />
      <Navbar />
      <Hero />
    </>
  );
}

export default Home;