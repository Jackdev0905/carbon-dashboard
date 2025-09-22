import Header from "@/components/Header";
import "./globals.css";
import Sidebar from "@/components/Sidebar";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Header />
        <div className="flex pt-16 min-h-screen">
          <Sidebar />
          <main className="ml-16 p-2 sm:ml-56 sm:p-6  md:ml-64 flex-1  bg-gray-100 ">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
