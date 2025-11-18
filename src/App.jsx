import Navbar from "./components/navbar.jsx";
import Footer from "./components/footer.jsx";

export default function App({ children }) {
  return (
    <>
      <Navbar />
      <main>{children}</main>
      <Footer />
    </>
  );
}
