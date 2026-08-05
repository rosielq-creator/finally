import "./sites.css";

export const metadata = {
  title: "GreenTomato 3D Studio",
  description: "An interactive 3D creative studio experience.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
