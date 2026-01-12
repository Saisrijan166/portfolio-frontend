import DesktopShellClient from "./DesktopShellClient";
import { SystemThemeProvider } from "@/context/SystemThemeContext";

export default function DesktopShell() {
  return (
    <SystemThemeProvider>
      <DesktopShellClient />
    </SystemThemeProvider>
  );
}
