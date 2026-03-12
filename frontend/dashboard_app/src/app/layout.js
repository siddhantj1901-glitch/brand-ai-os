import "./globals.css";
import Sidebar from "../components/Sidebar";

export const metadata = {
  title: "Brand AI OS",
  description: "AI-Driven Brand Operating System",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="flex min-h-screen bg-slate-900 text-slate-100">
        <Sidebar />
        <main className="flex-1 ml-64 p-8 overflow-auto">
          {children}
        </main>
      </body>
    </html>
  );
}
