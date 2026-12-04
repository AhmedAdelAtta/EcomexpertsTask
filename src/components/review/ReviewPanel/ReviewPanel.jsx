import { useState } from "react";

import { useBundle } from "../../../hooks/useBundle";
import { saveBundle } from "../../../utils/storage";

import ReviewGroup from "../ReviewGroup/ReviewGroup";
import ReviewFooter from "../ReviewFooter/ReviewFooter";

import styles from "./ReviewPanel.module.css";

export default function ReviewPanel({ panelRef, onCheckout }) {
  const { state, summary } = useBundle();

  const [saveResult, setSaveResult] = useState(null);

  const saveStatus = saveResult?.state === state ? saveResult.status : "idle";

  function handleSave() {
    const success = saveBundle(state);

    setSaveResult({
      state,
      status: success ? "success" : "error",
    });
  }

  return (
    <aside
      ref={panelRef}
      tabIndex={-1}
      className={styles.panel}
      aria-labelledby="review-heading"
    >
      <header className={styles.header}>
        <span className={styles.eyebrow}>Review</span>

        <h2 id="review-heading" className={styles.title}>
          Your security system
        </h2>

        <p className={styles.description}>
          Review your personalized protection system designed to keep what
          matters most safe.
        </p>
      </header>

      <div className={styles.groups}>
        {summary.groups.length > 0 ? (
          summary.groups.map((group) => (
            <ReviewGroup key={group.category} group={group} />
          ))
        ) : (
          <p className={styles.empty}>
            Start choosing products to build your personalized security system.
          </p>
        )}
      </div>

      <ReviewFooter
        totals={summary.totals}
        onCheckout={onCheckout}
        onSave={handleSave}
        saveStatus={saveStatus}
      />
    </aside>
  );
}
