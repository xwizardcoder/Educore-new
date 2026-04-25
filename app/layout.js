import "./globals.css"; 

export const metadata = {
  title: "Dashboard App",
  description: "Next.js Firebase Dashboard",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-black text-white">
        {children}
      </body>
    </html>
  );
}