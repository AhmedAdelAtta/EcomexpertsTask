import { useRef } from "react";

import BundleBuilder from "./components/builder/BundleBuilder/BundleBuilder";
import ReviewPanel from "./components/review/ReviewPanel/ReviewPanel";

import styles from "./App.module.css";

function App() {
  const reviewRef = useRef(null);

  function handleReviewSystem() {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    reviewRef.current?.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "start",
    });

    reviewRef.current?.focus({
      preventScroll: true,
    });
  }

  function handleCheckout() {
    window.alert(
      "Your security system is ready! Checkout is not available in this prototype.",
    );
  }

  return (
    <main className={styles.container}>
      <div className={styles.layout}>
        <BundleBuilder onComplete={handleReviewSystem} />

        <ReviewPanel panelRef={reviewRef} onCheckout={handleCheckout} />
      </div>
    </main>
  );
}

export default App;
