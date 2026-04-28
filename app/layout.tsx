import "./globals.css";
import Providers from "../providers/i18nProvider";

// import  BackToTop  from "@/components/BackToTop";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <body>

        <Providers>
          {children}
        </Providers>

      </body>
    </html>
  )
}
