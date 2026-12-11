import "./globals.css";

export const metadata = {
  title: "Aurelia Residences | A quieter kind of extraordinary",
  description:
    "Explore Aurelia Residences, a considered collection of homes beside Pune's green heart. Find your floor, discover a home, and arrange a private viewing.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
