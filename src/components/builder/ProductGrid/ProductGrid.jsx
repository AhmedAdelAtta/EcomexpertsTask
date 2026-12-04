import ProductCard from "../ProductCard/ProductCard";

import styles from "./ProductGrid.module.css";

export default function ProductGrid({ products }) {
  const isSingleProduct = products.length === 1;

  const isCameraGrid =
    products.length > 0 &&
    products.every((product) => product.stepId === "cameras");

  return (
    <div
      className={[
        styles.grid,
        isSingleProduct ? styles.single : "",
        isCameraGrid ? styles.cameraGrid : "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {products.map((product) => (
        <div className={styles.item} key={product.id}>
          <ProductCard product={product} />
        </div>
      ))}
    </div>
  );
}
