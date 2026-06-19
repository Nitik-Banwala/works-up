import Navbar from "@/components/common/Navbar";
import "./globals.css";
import Footer from "@/components/common/Footer";


export const metadata = {
  title: "Works-Up",
  description: "Works-Up",
  images: ["/meta.png"],
  openGraph: {
    title: "Works-Up",
    description: "Works-Up",
    images: ["/meta.png"],
  },
};
export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
    >
      <body>
        <Navbar/>
        {children}
        <Footer/>
        </body>
    </html>
  );
}
