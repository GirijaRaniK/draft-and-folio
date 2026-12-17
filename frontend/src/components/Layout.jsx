
import Header from "./Header";
import Footer from "./Footer";

function Layout({ children, headerInsideContent = false }) {
  return (
    <div className="website">

      {!headerInsideContent && <Header />}

      <main className="page-content">
        {children}
      </main>

      <Footer />

    </div>
  );
}

export default Layout;
