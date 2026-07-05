import products from "../../data/products";
import ProductCard from "../ProductCard/ProductCard";
import SectionTitle from "../SectionTitle/SectionTitle";
import "./FeaturedProducts.css";

function FeaturedProducts() {
  return (
    <section className="featured">
      <div className="container">

        <SectionTitle
          title="Featured Products"
          subtitle="Explore our latest collection."
        />

        <div className="featured-grid">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>

      </div>
    </section>
  );
}

export default FeaturedProducts;