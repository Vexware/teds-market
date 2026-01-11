import "./globals.css";

export default function RootLayout({ children }) {
  return (
    <html>
      <body className="bg-[#0b0e17] text-white">
        <div className="flex justify-between px-8 py-4 border-b border-purple-500">
          <h1 className="text-purple-400 text-xl font-bold">Ted’s Market</h1>
          <div className="flex gap-6">
            <a href="/store">Store</a>
            <a href="/dashboard">Dashboard</a>
            <a href="/login">Login</a>
          </div>
        </div>
        {children}
      </body>
    </html>
  );
}
