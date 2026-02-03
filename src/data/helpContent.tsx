// src/data/helpContent.tsx

import { HelpItem } from "@/lib/types";

export const HELP_ITEMS: HelpItem[] = [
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
