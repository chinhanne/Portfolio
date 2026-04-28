"use client";

import "@/i18n";
import { I18nextProvider } from "react-i18next";
import i18n from "@/i18n";
import { App as AntApp, ConfigProvider, theme as antTheme } from "antd";
import { AppProvider, useApp } from "@/context/AppContext";

// Inner component that can access useApp() (inside AppProvider)
function AntdThemeWrapper({ children }: { children: React.ReactNode }) {
  const { theme, mounted } = useApp();

  const isDark = theme === "dark";

  // Don't render children until mounted to prevent hydration mismatch flash
  if (!mounted) {
    return (
      <div style={{
        position: "fixed",
        inset: 0,
        background: "#0a0a0f",
        zIndex: 9999,
      }} />
    );
  }

  return (
    <ConfigProvider
      theme={{
        algorithm: isDark
          ? antTheme.darkAlgorithm
          : antTheme.defaultAlgorithm,
        token: {
          colorPrimary: "#6366f1",
          borderRadius: 8,
          ...(isDark && {
            colorBgContainer: "#18181b",
            colorBgElevated: "#1f1f23",
            colorBgLayout: "#0a0a0f",
            colorBorder: "#2e2e35",
            colorBorderSecondary: "#27272a",
            colorText: "#e4e4e7",
            colorTextSecondary: "#a1a1aa",
            colorTextTertiary: "#71717a",
            colorTextQuaternary: "#52525b",
            colorBgSpotlight: "#27272a",
          }),
        },
        components: {
          ...(isDark && {
            Card: {
              colorBgContainer: "#18181b",
              colorBorderSecondary: "#2e2e35",
            },
            Tag: {
              defaultBg: "#27272a",
              defaultColor: "#d4d4d8",
            },
            Segmented: {
              itemSelectedBg: "#6366f1",
              itemSelectedColor: "#ffffff",
              itemHoverBg: "#27272a",
              trackBg: "#18181b",
              itemColor: "#a1a1aa",
            },
            Switch: {
              colorPrimary: "#6366f1",
              colorPrimaryHover: "#818cf8",
            },
            Button: {
              colorBgContainer: "#27272a",
              colorBorder: "#3f3f46",
              colorText: "#e4e4e7",
            },
          }),
          ...(!isDark && {
            Segmented: {
              itemSelectedBg: "#dbeafe",
              itemSelectedColor: "#1d4ed8",
              itemHoverBg: "#f1f5f9",
            },
          }),
        },
      }}
    >
      <AntApp>
        <I18nextProvider i18n={i18n}>
          {children}
        </I18nextProvider>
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
      <AntdThemeWrapper>
        {children}
      </AntdThemeWrapper>
    </AppProvider>
  );
}