import { steps } from "../../../data/bundleData";

import { useBundle } from "../../../hooks/useBundle";

import { getProductsByStep } from "../../../utils/catalog";

import { getStepSelectedCount } from "../../../utils/bundleSelectors";

import AccordionStep from "../AccordionStep/AccordionStep";
import ProductGrid from "../ProductGrid/ProductGrid";
import PlanSelector from "../PlanSelector/PlanSelector";

import styles from "./BundleBuilder.module.css";

import { useEffect, useRef } from "react";

export default function BundleBuilder({ onComplete }) {
  const { state, toggleStep, openStep } = useBundle();

  const pendingStepRef = useRef(null);

  function handleNext(stepId) {
    pendingStepRef.current = stepId;
    openStep(stepId);
  }

  useEffect(() => {
    const targetStep = pendingStepRef.current;

    if (!targetStep || targetStep !== state.activeStep) {
      return;
    }

    pendingStepRef.current = null;

    const trigger = document.getElementById(`step-${targetStep}-trigger`);

    if (!trigger) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    trigger.focus({ preventScroll: true });

    if (window.matchMedia("(max-width: 1199px)").matches) {
      trigger.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
        block: "start",
      });
    }
  }, [state.activeStep]);

  return (
    <section className={styles.builder} aria-label="Build your security system">
      <h1 className={styles.mobileHeading}>Let's get started!</h1>

      <div className={styles.steps}>
        {steps.map((step) => {
          const products = getProductsByStep(step.id);

          const nextStep = steps.find((item) => item.id === step.nextStepId);

          const isOpen = state.activeStep === step.id;

          const selectedCount = getStepSelectedCount(state, step.id);

          return (
            <AccordionStep
              key={step.id}
              step={step}
              totalSteps={steps.length}
              isOpen={isOpen}
              selectedCount={selectedCount}
              nextStep={nextStep}
              onToggle={() => toggleStep(step.id)}
              onNext={() => handleNext(step.nextStepId)}
              onComplete={onComplete}
            >
              {step.id === "plan" ? (
                <PlanSelector />
              ) : (
                <div className={styles.stepContent}>
                  {step.description && (
                    <p className={styles.description}>{step.description}</p>
                  )}

                  <ProductGrid products={products} />

                  {step.note && <p className={styles.note}>{step.note}</p>}
                </div>
              )}
            </AccordionStep>
          );
        })}
      </div>
    </section>
  );
}
