import Sidebar from "../components/Sidebar/Sidebar";
import Navbar from "../components/Navbar/Navbar";

function MainLayout({ children }) {
  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <Sidebar />

      <div style={{ flex: 1 }}>
        <Navbar />

        <main
          style={{
            padding: "30px",
            background: "#F8FAFC",
            minHeight: "100vh",
          }}
        >
          {children}
        </main>
      </div>
    </div>
  );
}

export default MainLayout;