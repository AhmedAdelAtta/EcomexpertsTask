import { describe, expect, it, vi } from "vitest";

import { render, screen, within } from "@testing-library/react";

import userEvent from "@testing-library/user-event";

import App from "../../App";

import BundleProvider from "../../context/BundleProvider";

function renderApp() {
  return render(
    <BundleProvider>
      <App />
    </BundleProvider>,
  );
}

function getBuilder() {
  return screen.getByRole("region", {
    name: "Build your security system",
  });
}

function getReview() {
  return screen.getByRole("complementary", {
    name: "Your security system",
  });
}

function getStepper(container, label) {
  return within(container).getByRole("group", {
    name: `${label} quantity`,
  });
}

describe("Bundle Builder integration", () => {
  it("opens the camera step on initial load", () => {
    renderApp();

    expect(
      screen.getByRole("button", {
        name: /choose your cameras/i,
      }),
    ).toHaveAttribute("aria-expanded", "true");

    expect(
      screen.getByRole("button", {
        name: /^choose your plan/i,
      }),
    ).toHaveAttribute("aria-expanded", "false");
  });

  it("renders the initial checkout total", () => {
    renderApp();

    expect(within(getReview()).getByText("$209.87")).toBeInTheDocument();
  });

  it("synchronizes quantities from builder to review", async () => {
    const user = userEvent.setup();

    renderApp();

    const builderStepper = getStepper(getBuilder(), "Wyze Cam v4 — White");

    await user.click(
      within(builderStepper).getByRole("button", {
        name: /increase/i,
      }),
    );

    const reviewStepper = getStepper(getReview(), "Wyze Cam v4 — White");

    expect(within(reviewStepper).getByText("2")).toBeInTheDocument();

    expect(within(getReview()).getByText("$237.85")).toBeInTheDocument();
  });

  it("synchronizes quantities from review to builder", async () => {
    const user = userEvent.setup();

    renderApp();

    const reviewStepper = getStepper(getReview(), "Wyze Cam v4 — White");

    await user.click(
      within(reviewStepper).getByRole("button", {
        name: /increase/i,
      }),
    );

    const builderStepper = getStepper(getBuilder(), "Wyze Cam v4 — White");

    expect(within(builderStepper).getByText("2")).toBeInTheDocument();
  });

  it("maintains independent quantities for camera variants", async () => {
    const user = userEvent.setup();

    renderApp();

    const builder = getBuilder();

    await user.click(
      within(builder).getByRole("button", {
        name: "Wyze Cam v4 — Black",
      }),
    );

    const blackStepper = getStepper(builder, "Wyze Cam v4 — Black");

    expect(within(blackStepper).getByText("0")).toBeInTheDocument();

    await user.click(
      within(blackStepper).getByRole("button", {
        name: /increase/i,
      }),
    );

    expect(getStepper(getReview(), "Wyze Cam v4 — Black")).toBeInTheDocument();

    expect(getStepper(getReview(), "Wyze Cam v4 — White")).toBeInTheDocument();

    await user.click(
      within(builder).getByRole("button", {
        name: "Wyze Cam v4 — White",
      }),
    );

    expect(
      within(getStepper(builder, "Wyze Cam v4 — White")).getByText("1"),
    ).toBeInTheDocument();
  });

  it("advances to the plan step", async () => {
    const user = userEvent.setup();

    renderApp();

    await user.click(
      screen.getByRole("button", {
        name: "Next: Choose your plan",
      }),
    );

    expect(
      screen.getByRole("button", {
        name: /^choose your plan/i,
      }),
    ).toHaveAttribute("aria-expanded", "true");

    expect(
      screen.getByRole("button", {
        name: /choose your cameras/i,
      }),
    ).toHaveAttribute("aria-expanded", "false");
  });

  it("updates the total when the plan is removed", async () => {
    const user = userEvent.setup();

    renderApp();

    await user.click(
      screen.getByRole("button", {
        name: /^choose your plan/i,
      }),
    );

    await user.click(
      screen.getByRole("radio", {
        name: "No subscription",
      }),
    );

    expect(within(getReview()).getByText("$199.88")).toBeInTheDocument();

    expect(
      within(getReview()).queryByRole("heading", {
        name: "Plan",
      }),
    ).not.toBeInTheDocument();
  });

  it("saves and restores the configured bundle", async () => {
    const user = userEvent.setup();

    const { unmount } = renderApp();

    await user.click(
      within(getStepper(getBuilder(), "Wyze Cam v4 — White")).getByRole(
        "button",
        {
          name: /increase/i,
        },
      ),
    );

    await user.click(
      screen.getByRole("button", {
        name: "Save my system for later",
      }),
    );

    expect(
      screen.getByText("Your system has been saved successfully."),
    ).toBeInTheDocument();

    unmount();

    renderApp();

    expect(
      within(getStepper(getBuilder(), "Wyze Cam v4 — White")).getByText("2"),
    ).toBeInTheDocument();

    expect(within(getReview()).getByText("$237.85")).toBeInTheDocument();
  });

  it("shows a checkout confirmation", async () => {
    const user = userEvent.setup();

    const alertSpy = vi.spyOn(window, "alert").mockImplementation(() => {});

    renderApp();

    await user.click(
      screen.getByRole("button", {
        name: "Checkout",
      }),
    );

    expect(alertSpy).toHaveBeenCalledTimes(1);
  });

  it("allows the shopper to restore a removed subscription", async () => {
    const user = userEvent.setup();

    renderApp();

    await user.click(
      screen.getByRole("button", {
        name: /^choose your plan/i,
      }),
    );

    await user.click(
      screen.getByRole("radio", {
        name: "No subscription",
      }),
    );

    expect(within(getReview()).getByText("$199.88")).toBeInTheDocument();

    await user.click(
      screen.getByRole("radio", {
        name: "Cam Unlimited",
      }),
    );

    expect(within(getReview()).getByText("$209.87")).toBeInTheDocument();

    expect(
      within(getReview()).getByRole("heading", {
        name: "Plan",
      }),
    ).toBeInTheDocument();
  });

  it("removes a product when its quantity reaches zero", async () => {
    const user = userEvent.setup();

    renderApp();

    const reviewStepper = getStepper(getReview(), "Wyze Cam v4 — White");

    await user.click(
      within(reviewStepper).getByRole("button", {
        name: /decrease/i,
      }),
    );

    expect(
      within(getReview()).queryByRole("group", {
        name: "Wyze Cam v4 — White quantity",
      }),
    ).not.toBeInTheDocument();

    expect(
      within(getStepper(getBuilder(), "Wyze Cam v4 — White")).getByText("0"),
    ).toBeInTheDocument();

    expect(within(getReview()).getByText("$181.89")).toBeInTheDocument();
  });

  it("updates the review when a builder quantity is decreased", async () => {
    const user = userEvent.setup();

    renderApp();

    const builderStepper = getStepper(getBuilder(), "Wyze Cam Pan v3 — White");

    await user.click(
      within(builderStepper).getByRole("button", {
        name: /decrease/i,
      }),
    );

    expect(
      within(getStepper(getReview(), "Wyze Cam Pan v3 — White")).getByText("1"),
    ).toBeInTheDocument();

    expect(within(getReview()).getByText("$174.89")).toBeInTheDocument();
  });

  it("focuses the review panel after completing the builder", async () => {
    const user = userEvent.setup();

    renderApp();

    await user.click(
      screen.getByRole("button", {
        name: /^add extra protection/i,
      }),
    );

    await user.click(
      screen.getByRole("button", {
        name: "Review your system",
      }),
    );

    expect(getReview()).toHaveFocus();

    expect(Element.prototype.scrollIntoView).toHaveBeenCalled();
  });

  it("shows an error when the bundle cannot be saved", async () => {
    const user = userEvent.setup();

    renderApp();

    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("Storage unavailable");
    });

    await user.click(
      screen.getByRole("button", {
        name: "Save my system for later",
      }),
    );

    expect(screen.getByText(/unable to save your system/i)).toBeInTheDocument();

    expect(
      screen.queryByText("Your system has been saved successfully."),
    ).not.toBeInTheDocument();
  });
});
