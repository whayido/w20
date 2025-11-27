import type { Metadata } from "next";
import Header from "./components/Header/header";
import Footer from "./components/Footer/footer";

export const metadata: Metadata = {
  title: "w20",
  description: "Gesowash Whayido",
  robots: "index, follow",
  
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },
  openGraph: {
    title: "w20",
    description: "whayido",
    url: "https://www.w20.com",
    type: "website",
    locale: "ru_RU",
    siteName: " w20",
    images: [
      {
        url: "/favicon.ico",
        width: 900,
        height: 500,
        alt: "whayido",
      },
    ],
},
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body>
        <Header/>
        {children}
        <Footer/>
      </body>
    </html>
  );
}
