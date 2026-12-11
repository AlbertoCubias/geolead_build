import type { Metadata } from "next";
import { Archivo, Lato, Source_Code_Pro } from "next/font/google";
import { ThemeProvider } from "next-themes";
import "./globals.css";

const defaultUrl = process.env.VERCEL_URL
  ? `https://${process.env.VERCEL_URL}`
  : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(defaultUrl),
  title: "GeoLead | Satellite intelligence",
  description: "Analyze satellite imagery and surface patterns with GeoLead.",
};

const archivo = Archivo({
  variable: "--font-archivo",
  display: "swap",
  subsets: ["latin"],
});
const lato = Lato({ variable: "--font-lato", display: "swap", subsets: ["latin"], weight: ["400", "700"] });
const sourceCodePro = Source_Code_Pro({ variable: "--font-source-code-pro", display: "swap", subsets: ["latin"], weight: ["500"] });

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${archivo.variable} ${lato.variable} ${sourceCodePro.variable} antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
