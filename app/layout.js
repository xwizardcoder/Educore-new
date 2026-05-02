// import "./globals.css"; 

// export const metadata = {
//   title: "Dashboard App",
//   description: "Next.js Firebase Dashboard",
// };

// export default function RootLayout({ children }) {
//   return (
//     <html lang="en">
//       <body className="bg-black text-white">
//         {children}
//       </body>
//     </html>
//   );
// }



import "./globals.css";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export const metadata = {
  title: "Dashboard App",
  description: "Next.js Firebase Dashboard",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-black text-white">
        {children}

        <ToastContainer
          position="top-right"
          autoClose={2000}
          theme="colored"
        />
      </body>
    </html>
  );
}