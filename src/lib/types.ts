// src/lib/types.ts

export interface DockItem {
  id: string;
  title: string;
  icon: string;
  appWindowId?: string;
};

export interface DockShowApps {
  id: string;
  title: string;
  icon: string;
  appWindowId?: string;
};

export type WindowInstance = {
  id: string;
  appId: string;
  x: number;
  y: number;
  width: number;
  height: number;
  zIndex: number;
  minimized: boolean;
  maximized: boolean;
  element?: React.ReactNode;
};

export type WindowManagerFns = {
  open: (appId: string) => void;
  close: (id: string) => void;
  focus: (id: string) => void;
  minimize: (id: string) => void;
  maximize: (id: string) => void;
  restoreDown: (id: string) => void;
  move: (id: string, x: number, y: number) => void;
  getRunningApps: () => WindowInstance[];
  getActiveApps: () => WindowInstance[];
  minimizeAll: () => void;
  closeAll: () => void;
  getOpenAppIds: () => string[];
};

export type WindowSizeConfig = {
  defaultSize: {
    width: number;
    height: number;
  };
  minSize?: {
    width: number;
    height: number;
  };
};

export type WindowLayoutMetrics = {
  leftOffset: number;
  topOffset: number;
  bottomOffset?: number;
  availableWidth: number;
  availableHeight: number;
  isMobile: boolean;
  maximized: boolean;
};

export type SystemControlsState = {
  wifi: boolean;
  bluetooth: boolean;
  sound: number;
  soundMuted: boolean;
  brightness: number;
  battery: number;
  charging: boolean;
  lowBatteryPopup: boolean;
  popupAnimate: boolean;
  notificationOpen: boolean;
  hasNotification: boolean;
  quotePopupOpen: boolean;
  isAirPlaneMode: boolean;
  nightLight: boolean;
  nightLightBrightnessBackup: number,
  // actions
  setSound: (v: number) => void;
  toggleSound: () => void;
  setBrightness: (v: number) => void;
  toggleWifi: () => void;
  toggleBluetooth: () => void;
  toggleCharging: () => void;
  tickBattery: () => void;
  toggleNightLight: () => void;
  setNotificationOpen: (v: boolean) => void;
  setHasNotification: (v: boolean) => void;
  setQuotePopupOpen: (v: boolean) => void;
  toggleAPMode: (v: boolean) => void;
  closeLowBatteryPopup: () => void;
  bluetoothDevice: any | null;
  bluetoothConnected: boolean;
  bluetoothConnecting: boolean;
  connectBluetooth: () => Promise<void>;
  deviceBattery: number | null;
  disconnectBluetooth: () => void;
};

export type CalendarState = {
  dateTimeOpen: boolean;

  open: () => void;
  close: () => void;
  toggleCal: () => void;
};

export type ActivitiesState = {
  open: boolean;

  openActivities: () => void;
  closeActivities: () => void;
  toggleActivities: () => void;
  openApp: (appId: string) => void;
  closeApp: (appId: string) => void;
  closeAll: () => void;
};

export type ShortcutAction = string;

export type KeyboardShortcut = {
  action: ShortcutAction;
  combo: {
    shift?: boolean;
    key: string;
  };
  title: string;
  description: string;
};

export type AppBaseProps = {
  appId?: string;
};

export type HelpItem = {
  id: string;
  title: string;
  content: React.ReactNode;
};

export type SystemInfoRow = {
  label: string;
  value: string;
};

export type SystemInfoSection = {
  id: string;
  title: string;
  rows: SystemInfoRow[];
};