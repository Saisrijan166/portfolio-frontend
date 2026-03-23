// src/lib/shortcutRegistry.ts

import { KeyboardShortcut } from "./types";

export const DEFAULT_SHORTCUTS: KeyboardShortcut[] = [
  {
    action: "WINDOW_MINIMIZE",
    combo: { shift: true, key: "m" },
    title: "Minimize Window",
    description: "Hide the active window without closing it",
  },
  {
    action: "WINDOW_MAXIMIZE",
    combo: { shift: true, key: "arrowup" },
    title: "Maximize Window",
    description: "Expand the active window to full screen",
  },
  {
    action: "WINDOW_RESTORE",
    combo: { shift: true, key: "arrowdown" },
    title: "Restore Window",
    description: "Return the window to its previous size",
  },
  {
    action: "WINDOW_CLOSE",
    combo: { shift: true, key: "w" },
    title: "Close Window",
    description: "Close the active window and exit the app",
  },
  {
    action: "MOVE_BTW_WINDOWS",
    combo: { shift: true, key: "enter" },
    title: "Switch Between Windows",
    description: "Jump between currently open windows",
  },
  {
    action: "WINDOW_RECENT",
    combo: { shift: true, key: "y" },
    title: "Recent Window",
    description: "Switch to the most recently used window",
  },

  // IMAGE VIEWER SHORTCUTS
  {
    action: "NEXT_IMAGE",
    combo: { key: "arrowright" },
    title: "Next Image",
    description: "Go to the next image",
  },
  {
    action: "PREV_IMAGE",
    combo: { key: "arrowleft" },
    title: "Previous Image",
    description: "Go to the previous image",
  },
  {
    action: "CLOSE_IMAGE",
    combo: { key: "escape" },
    title: "Close Image Viewer",
    description: "Close the image viewer",
  },
  {
    action: "ADD_TAG",
    combo: { key: "enter" },
    title: "Add Other Custom Input",
    description: "Add your other custom input to the existing list",
  },

];
