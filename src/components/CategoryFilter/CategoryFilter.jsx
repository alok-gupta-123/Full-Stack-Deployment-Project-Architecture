import "./CategoryFilter.css";

function CategoryFilter({
  categories = [],
  selectedCategory,
  setSelectedCategory,
}) {
  return (
    <div className="category-buttons">
      {categories.map((category) => (
        <button
          key={category}
          className={selectedCategory === category ? "active" : ""}
          onClick={() => setSelectedCategory(category)}
        >
          {category}
        </button>
      ))}
    </div>
  );
}

export default CategoryFilter;