import { fireEvent, render, screen } from "@testing-library/react";
import { LazyMotion, MotionConfig, domAnimation } from "motion/react";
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

  it("filters exhibition artworks and opens interactive wall-mount lightbox", () => {
    useUiStore.getState().setLanguage("en");
    renderPreview();

    fireEvent.click(screen.getByRole("button", { name: "Ceramics" }));
    expect(screen.getByText("Glazed Mineral Vessel")).toBeInTheDocument();
    expect(screen.queryByText("Cairo Morning Reflections")).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /wall & loupe/i }));
    expect(screen.getByRole("dialog", { name: /glazed mineral vessel/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /obsidian gallery/i })).toBeInTheDocument();
  });

  it("opens collector bag drawer and dynamically updates shipping total by governorate", () => {
    useUiStore.getState().setLanguage("en");
    renderPreview();

    const acquireButtons = screen.getAllByRole("button", { name: /acquire/i });
    fireEvent.click(acquireButtons[0]!);

    const dialog = screen.getByRole("dialog", { name: /shopping bag/i });
    expect(dialog).toBeInTheDocument();

    const select = screen.getByLabelText(/shipping to/i);
    fireEvent.change(select, { target: { value: "ALEXANDRIA" } });
    expect(screen.getByText(/shipping \(alexandria\)/i)).toBeInTheDocument();
  });
});
