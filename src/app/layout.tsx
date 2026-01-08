import "../styles/globals.css";

import { AuthProvider } from "../providers/auth-provider";
import { ThemeProvider } from "../providers/ThemeProvider";
import { DirectionProvider } from "../providers/DirectionProvider";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // <html lang="fa" dir="rtl">
    //   <body>
    //     <AuthProvider>{children}</AuthProvider>
    //   </body>
    // </html>
    <html lang="fa" suppressHydrationWarning>
      <body>
        <AuthProvider>
          <ThemeProvider>
            <DirectionProvider>{children}</DirectionProvider>
          </ThemeProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
