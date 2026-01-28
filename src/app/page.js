import Header from "@/components/Header/Header";
import Hero from "@/components/Hero/Hero";
import SpecialsSection from "@/components/Specials/SpecialsSection";
import BannerDivider from "@/components/BannerDivider/BannerDivider";
import MenuSection from "@/components/MenuSection/MenuSection";
import PromoBanner from "@/components/PromoBanner/PromoBanner";
import Footer from "@/components/Footer/Footer";

export const metadata = {
  title: "Caseiro Sandwich | O Melhor Sabor da Cidade",
  description:
    "Descubra o verdadeiro sabor artesanal no Caseiro Sandwich. Ingredientes frescos e receitas exclusivas.",
};

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />

      <SpecialsSection />

      <BannerDivider />

      <MenuSection />

      <PromoBanner />

      <Footer />
    </main>
  );
}
