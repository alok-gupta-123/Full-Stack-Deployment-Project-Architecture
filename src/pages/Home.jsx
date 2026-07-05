import Hero from "../components/Hero/Hero";
import CategoryFilter from "../components/CategoryFilter/CategoryFilter";
import FeaturedProducts from "../components/FeaturedProducts/FeaturedProducts";

function Home() {
  return (
    <>
      <Hero />
      <CategoryFilter />
      <FeaturedProducts />
    </>
  );
}

export default Home;