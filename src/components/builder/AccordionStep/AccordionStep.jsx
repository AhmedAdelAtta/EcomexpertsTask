import Button from "../../common/Button/Button";
import Icon from "../../common/Icon/Icon";

import styles from "./AccordionStep.module.css";

export default function AccordionStep({
  step,
  totalSteps,
  isOpen,
  selectedCount,
  nextStep,
  onToggle,
  onNext,
  onComplete,
  children,
}) {
  const triggerId = `step-${step.id}-trigger`;
  const panelId = `step-${step.id}-panel`;

  return (
    <section
      className={[styles.step, isOpen ? styles.open : ""]
        .filter(Boolean)
        .join(" ")}
    >
      <div className={styles.eyebrow}>
        Step {step.number} of {totalSteps}
      </div>

      <h2 className={styles.heading}>
        <button
          id={triggerId}
          type="button"
          className={styles.trigger}
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={onToggle}
        >
          <Icon name={step.icon} size={26} className={styles.stepIcon} />

          <span className={styles.title}>{step.title}</span>

          <span className={styles.status}>
            <span className={styles.selectedCount}>
              {selectedCount} selected
            </span>

            <Icon name={isOpen ? "chevron-up" : "chevron-down"} size={16} />
          </span>
        </button>
      </h2>

      <div
        id={panelId}
        className={styles.panel}
        role="region"
        aria-labelledby={triggerId}
        hidden={!isOpen}
      >
        {isOpen && (
          <>
            {children}

            <div className={styles.navigation}>
              <Button
                variant="outline"
                onClick={nextStep ? onNext : onComplete}
              >
                {nextStep ? `Next: ${nextStep.title}` : "Review your system"}
              </Button>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
