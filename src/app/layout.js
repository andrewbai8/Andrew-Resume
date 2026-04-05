import "./globals.css";
 
export const metadata = {
  title: "Andrew Bai | Resume",
  description: "Resume of Andrew Bai — Information Systems Junior at the University of South Florida.",
};
 
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
 