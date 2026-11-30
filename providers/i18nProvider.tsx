"use client";

import "@/i18n";
import { I18nextProvider } from "react-i18next";
import i18n from "@/i18n";
import { App as AntApp, ConfigProvider, theme as antTheme } from "antd";
import { AppProvider, useApp } from "@/context/AppContext";

function AntdThemeWrapper({ children }: { children: React.ReactNode }) {
  const { theme } = useApp();
  const isDark = theme === "dark";

  return (
    <ConfigProvider
      theme={{
        algorithm: isDark
          ? antTheme.darkAlgorithm
          : antTheme.defaultAlgorithm,
        token: {
          colorPrimary: isDark ? "#6366f1" : "#4f46e5",
          borderRadius: 10,
          fontFamily: "var(--font-sans), ui-sans-serif, system-ui, sans-serif",
          ...(isDark && {
            colorBgContainer: "#0f1624",
            colorBgElevated: "#161f33",
            colorBgLayout: "#070a12",
            colorBorder: "rgba(148, 163, 184, 0.18)",
            colorBorderSecondary: "rgba(148, 163, 184, 0.12)",
            colorText: "#f1f5f9",
            colorTextSecondary: "#94a3b8",
          }),
        },
        components: {
          Segmented: isDark
            ? {
                itemSelectedBg: "#4f46e5",
                itemSelectedColor: "#ffffff",
                itemHoverBg: "#1e293b",
                trackBg: "#0f172a",
                itemColor: "#94a3b8",
              }
            : {
                itemSelectedBg: "#4f46e5",
                itemSelectedColor: "#ffffff",
                itemHoverBg: "#e2e8f0",
                trackBg: "#f1f5f9",
                itemColor: "#475569",
              },
        },
      }}
    >
      <AntApp>
        <I18nextProvider i18n={i18n}>{children}</I18nextProvider>
      </AntApp>
    </ConfigProvider>
  );
}

export default function Providers({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AppProvider>
      <AntdThemeWrapper>{children}</AntdThemeWrapper>
    </AppProvider>
  );
}
