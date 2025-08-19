// app/layout.tsx
import "./globals.css";
import { Metadata } from "next";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "NeuralCore – Segurança Inteligente",
  description: "ConfirmIA, AnalyticSEG e CrowdVision – soluções em visão computacional para segurança sem falsos alarmes.",
  metadataBase: new URL("https://neuralcore.vercel.app"), // troque para seu domínio customizado depois
  openGraph: {
    title: "NeuralCore – Segurança Inteligente",
    description: "Visão computacional que confirma eventos e reduz falsos alarmes. Compatível com câmeras analógicas e IP.",
    url: "https://neuralcore.vercel.app",
    siteName: "NeuralCore",
    images: [
      {
        url: "/assets/prints/analyticseg_grid.png",
        width: 1200,
        height: 630,
        alt: "NeuralCore – Segurança Inteligente",
      },
    ],
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "NeuralCore – Segurança Inteligente",
    description: "ConfirmIA, AnalyticSEG e CrowdVision: visão computacional aplicada à segurança.",
    images: ["/assets/prints/analyticseg_grid.png"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body className={inter.className + " bg-[#0b0f14] text-[#EAF2F7]"}>
        {children}
      </body>
    </html>
  );
}
