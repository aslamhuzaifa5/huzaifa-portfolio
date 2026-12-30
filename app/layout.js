import "./globals.css";
import Cursor from "./Cursor";

export const metadata = {
  title: "Huzaifa Aslam — Senior Video Editor",
  description: "Long form, podcast, typography aur short-form video editing. Lahore, Pakistan.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body><Cursor />{children}</body>
    </html>
  );
}
