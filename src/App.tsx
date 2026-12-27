import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactLenis } from "lenis/react";
import { LazyMotion, MotionConfig, domAnimation } from "motion/react";
import { useEffect } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router";
import { Toaster } from "sonner";

import { env } from "./config/env.js";
import { DesignPreviewPage } from "./features/design-preview/DesignPreviewPage.js";
import { useUiStore } from "./store/ui.store.js";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60_000,
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

export function App() {
  const { resolvedTheme, lang, setThemePreference } = useUiStore();

  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const listener = () => {
      if (useUiStore.getState().themePreference === "system") {
        setThemePreference("system");
      }
    };

    media.addEventListener("change", listener);
    return () => media.removeEventListener("change", listener);
  }, [setThemePreference]);

  return (
    <QueryClientProvider client={queryClient}>
      <LazyMotion features={domAnimation} strict>
        <MotionConfig reducedMotion="user">
          <ReactLenis root options={{ lerp: 0.1, smoothWheel: true, anchors: true }}>
            <BrowserRouter>
              <Routes>
                {env.enableDesignPreview && (
                  <>
                    <Route path="/design-preview" element={<DesignPreviewPage />} />
                    <Route path="/" element={<Navigate to="/design-preview" replace />} />
                  </>
                )}
                <Route
                  path="*"
                  element={
                    env.enableDesignPreview ? (
                      <Navigate to="/design-preview" replace />
                    ) : (
                      <main className="bg-canvas text-ink flex min-h-dvh items-center justify-center p-6 text-center">
                        <h1 className="font-display text-3xl font-semibold">
                          Eleya&apos;s Family Arts
                        </h1>
                      </main>
                    )
                  }
                />
              </Routes>
            </BrowserRouter>
            <Toaster position={lang === "ar" ? "top-left" : "top-right"} theme={resolvedTheme} />
          </ReactLenis>
        </MotionConfig>
      </LazyMotion>
    </QueryClientProvider>
  );
}
