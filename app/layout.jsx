import "./globals.css";
import { Inter, DM_Serif_Display } from "next/font/google";


const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});


const serif = DM_Serif_Display({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-serif",
});

export const metadata = {
  title: "Visit Dundalk",
  description: "Find the best bars & pubs in Dundalk",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">

      <body className={`${inter.variable} ${serif.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}