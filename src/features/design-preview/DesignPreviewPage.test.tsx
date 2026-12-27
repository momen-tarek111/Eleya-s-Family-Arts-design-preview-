import { fireEvent, render, screen } from "@testing-library/react";
import { MotionConfig } from "motion/react";
import { LazyMotion, domAnimation } from "motion/react";
import { describe, expect, it } from "vitest";

import { useUiStore } from "../../store/ui.store.js";
import { DesignPreviewPage } from "./DesignPreviewPage.js";

const renderPreview = () =>
  render(
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <DesignPreviewPage />
      </MotionConfig>
    </LazyMotion>,
  );

describe("DesignPreviewPage", () => {
  it("switches live between English (LTR) and Arabic (RTL) and between Light and Dark themes", () => {
    useUiStore.getState().setLanguage("en");
    useUiStore.getState().setThemePreference("light");

    renderPreview();

    expect(document.documentElement.getAttribute("dir")).toBe("ltr");
    expect(document.documentElement.getAttribute("data-theme")).toBe("light");

    fireEvent.click(screen.getByRole("button", { name: "العربية" }));
    expect(document.documentElement.getAttribute("dir")).toBe("rtl");
    expect(document.documentElement.getAttribute("lang")).toBe("ar");

    fireEvent.click(screen.getByRole("button", { name: "Toggle Light/Dark theme" }));
    expect(document.documentElement.getAttribute("data-theme")).toBe("dark");
  });

  it("opens interactive cart drawer when adding an artwork", () => {
    useUiStore.getState().setLanguage("en");
    renderPreview();

    const addButtons = screen.getAllByRole("button", { name: /add to bag/i });
    fireEvent.click(addButtons[0]!);

    expect(screen.getByRole("dialog", { name: /shopping bag/i })).toBeInTheDocument();
  });
});
