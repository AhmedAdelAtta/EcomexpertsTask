import { describe, expect, it, vi } from "vitest";

import { render, screen } from "@testing-library/react";

import userEvent from "@testing-library/user-event";

import QuantityStepper from "../../components/common/QuantityStepper/QuantityStepper";

describe("QuantityStepper", () => {
  it("renders the current quantity", () => {
    render(<QuantityStepper quantity={3} label="Camera" />);

    expect(screen.getByText("3")).toBeInTheDocument();
  });

  it("calls the increment handler", async () => {
    const user = userEvent.setup();

    const onIncrement = vi.fn();

    render(
      <QuantityStepper quantity={1} label="Camera" onIncrement={onIncrement} />,
    );

    await user.click(
      screen.getByRole("button", {
        name: "Increase Camera quantity",
      }),
    );

    expect(onIncrement).toHaveBeenCalledTimes(1);
  });

  it("calls the decrement handler", async () => {
    const user = userEvent.setup();

    const onDecrement = vi.fn();

    render(
      <QuantityStepper quantity={2} label="Camera" onDecrement={onDecrement} />,
    );

    await user.click(
      screen.getByRole("button", {
        name: "Decrease Camera quantity",
      }),
    );

    expect(onDecrement).toHaveBeenCalledTimes(1);
  });

  it("disables decrement at the minimum", () => {
    render(<QuantityStepper quantity={0} label="Camera" />);

    expect(
      screen.getByRole("button", {
        name: "Decrease Camera quantity",
      }),
    ).toBeDisabled();
  });

  it("disables increment at the maximum", () => {
    render(<QuantityStepper quantity={1} max={1} label="Subscription" />);

    expect(
      screen.getByRole("button", {
        name: "Increase Subscription quantity",
      }),
    ).toBeDisabled();
  });

  it("disables both controls for required products", () => {
    render(
      <QuantityStepper quantity={1} min={1} max={1} label="Required hub" />,
    );

    expect(
      screen.getByRole("button", {
        name: "Decrease Required hub quantity",
      }),
    ).toBeDisabled();

    expect(
      screen.getByRole("button", {
        name: "Increase Required hub quantity",
      }),
    ).toBeDisabled();
  });
});
