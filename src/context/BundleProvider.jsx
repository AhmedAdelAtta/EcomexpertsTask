import { useCallback, useMemo, useReducer } from "react";

import { BundleContext } from "./BundleContext";

import { BUNDLE_ACTIONS, bundleReducer } from "./bundleReducer";

import { getBundleSummary } from "../utils/bundleSelectors";

import { loadBundle } from "../utils/storage";

export default function BundleProvider({ children }) {
  const [state, dispatch] = useReducer(bundleReducer, undefined, loadBundle);

  const incrementQuantity = useCallback((productId, variantId) => {
    dispatch({
      type: BUNDLE_ACTIONS.INCREMENT_QUANTITY,
      productId,
      variantId,
    });
  }, []);

  const decrementQuantity = useCallback((productId, variantId) => {
    dispatch({
      type: BUNDLE_ACTIONS.DECREMENT_QUANTITY,
      productId,
      variantId,
    });
  }, []);

  const selectVariant = useCallback((productId, variantId) => {
    dispatch({
      type: BUNDLE_ACTIONS.SELECT_VARIANT,
      productId,
      variantId,
    });
  }, []);

  const toggleStep = useCallback((stepId) => {
    dispatch({
      type: BUNDLE_ACTIONS.TOGGLE_STEP,
      stepId,
    });
  }, []);

  const openStep = useCallback((stepId) => {
    dispatch({
      type: BUNDLE_ACTIONS.OPEN_STEP,
      stepId,
    });
  }, []);

  const summary = useMemo(() => getBundleSummary(state), [state]);

  const value = useMemo(
    () => ({
      state,
      summary,
      incrementQuantity,
      decrementQuantity,
      selectVariant,
      toggleStep,
      openStep,
    }),
    [
      state,
      summary,
      incrementQuantity,
      decrementQuantity,
      selectVariant,
      toggleStep,
      openStep,
    ],
  );

  return (
    <BundleContext.Provider value={value}>{children}</BundleContext.Provider>
  );
}
