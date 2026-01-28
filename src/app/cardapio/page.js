import Header from "@/components/Header/Header";
import MenuSection from "@/components/MenuSection/MenuSection";
import Footer from "@/components/Footer/Footer";

export const metadata = {
  title: "Cardápio Completo | Caseiro Sandwich",
  description:
    "Explore nosso cardápio completo com sanduíches artesanais, burgers grelhados, combos e muito mais.",
};

export default function CardapioPage() {
  return (
    <main style={{ paddingTop: "80px" }}>
      {" "}
      {/* Padding para compensar o Header fixo */}
      <Header />
      <div
        className="container"
        style={{ textAlign: "center", padding: "60px 20px 20px" }}
      >
        <h1
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "3rem",
            color: "var(--accent)",
            textTransform: "uppercase",
          }}
        >
          Nosso Cardápio
        </h1>
      </div>
      <MenuSection />
      <Footer />
    </main>
  );
}
