// src/data/helpContent.tsx

import { HelpItem } from "@/lib/types";

export const VIEWER_HELP_ITEMS: HelpItem[] = [
  {
    id: "quick-start",
    title: "Quick Start",
    content: (
      <ul className="space-y-2">
        <li>• Launch apps from the Dock</li>
        <li>• Click any window to focus it</li>
        <li>• Use Activities to manage running apps</li>
        <li>• Customize everything from Settings</li>
      </ul>
    ),
  },
  {
    id: "gestures-shortcuts",
    title: "Gestures & Shortcuts",
    content: (
      <ul className="space-y-2">
        <li>• Keyboard shortcuts use Shift + Letter combos</li>
        <li>• Drag windows to reposition</li>
        <li>• Mobile supports tap & swipe navigation</li>
        <li>• Hover elements to reveal tooltips</li>
      </ul>
    ),
  },
  {
    id: "system-features",
    title: "System Features",
    content: (
      <ul className="space-y-2">
        <li>• Advanced window management engine</li>
        <li>• Desktop widgets & live panels</li>
        <li>• Theme & wallpaper system</li>
        <li>• Interactive 3D desktop environment</li>
      </ul>
    ),
  },
  {
    id: "troubleshooting",
    title: "Troubleshooting",
    content: (
      <ul className="space-y-2">
        <li>• Reopen apps if something feels stuck</li>
        <li>• Some features vary by device</li>
        <li>• Performance depends on hardware</li>
      </ul>
    ),
  },
  {
    id: "about",
    title: "About",
    content: (
      <div className="space-y-2">
        <p>This system is a portfolio-grade OS experience.</p>
        <p>
          Designed to showcase UI engineering, system architecture, and
          interaction design.
        </p>
        <p>Built using modern web technologies.</p>
      </div>
    ),
  },
  {
    id: "tips-discovery",
    title: "Tips & Discovery",
    content: (
      <ul className="space-y-2">
        <li>• Enable widgets from Desktop Settings</li>
        <li>• Try different themes for different moods</li>
        <li>• Explore the 3D desktop for hidden details</li>
      </ul>
    ),
  },
];

export const ADMIN_HELP_ITEMS: HelpItem[] = [
  {
    id: "managing-content",
    title: "Managing Content",
    content: (
      <ul className="space-y-2">
        <li>• Use Admin Apps to create and edit your portfolio data</li>
        <li>• Changes are saved immediately to the database on commit</li>
        <li>• Use the "Live Portfolio" button to preview your public view</li>
        <li>• Drag-and-drop or use the Plus icon to add new entries</li>
      </ul>
    ),
  },
  {
    id: "account-security",
    title: "Account & Security",
    content: (
      <ul className="space-y-2">
        <li>• Update your password regularly from Account Settings</li>
        <li>• Ensure your "Primary Email" is always up to date</li>
        <li>• Your connection is secured via encryption</li>
        <li>• Log out or Shut Down to clear your active session</li>
      </ul>
    ),
  },
  {
    id: "shortcuts-tips",
    title: "Admin Shortcuts",
    content: (
      <ul className="space-y-2">
        <li>• Press **Enter** in tag inputs to quickly add items</li>
        <li>• Use **Shift + S** to quickly open Settings</li>
        <li>• Check character counts to stay within system limits</li>
        <li>• Use the "Copy Link" shortcut to share your portfolio</li>
      </ul>
    ),
  },
];
