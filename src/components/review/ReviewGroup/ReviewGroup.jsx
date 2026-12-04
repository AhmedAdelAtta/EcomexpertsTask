import ReviewItem from '../ReviewItem/ReviewItem';

import styles from './ReviewGroup.module.css';

export default function ReviewGroup({ group }) {
  const productCounts = group.items.reduce((counts, item) => {
    counts[item.productId] = (counts[item.productId] ?? 0) + 1;

    return counts;
  }, {});

  return (
    <section className={styles.group} aria-label={group.category}>
      <h3 className={styles.heading}>{group.category}</h3>

      <ul className={styles.items}>
        {group.items.map((item) => (
          <ReviewItem
            key={item.id}
            item={item}
            showVariant={
              productCounts[item.productId] > 1 ||
              Boolean(item.variantId !== 'white' && item.variantName)
            }
          />
        ))}
      </ul>
    </section>
  );
}
