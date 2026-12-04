import styles from "./DiscountBadge.module.css";

export default function DiscountBadge({ children }) {
  if (!children) {
    return null;
  }

  return <span className={styles.badge}>{children}</span>;
}
