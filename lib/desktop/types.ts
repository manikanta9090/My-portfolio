export type AppId =
  | 'about'
  | 'projects'
  | 'experience'
  | 'achievements'
  | 'skills'
  | 'resume'
  | 'notes'
  | 'terminal'
  | 'reading'
  | 'github'
  | 'contact'
  | 'socials'
  | 'linkedin';

export interface Point {
  x: number;
  y: number;
}

export interface Size {
  w: number;
  h: number;
}

export interface Rect extends Point, Size {}

export interface Viewport {
  width: number;
  height: number;
}

export type SnapZone = 'left' | 'right' | 'top' | 'none';

export type ResizeHandle = 'n' | 's' | 'e' | 'w' | 'nw' | 'ne' | 'sw' | 'se';

export interface WindowState {
  id: AppId;
  rect: Rect;
  z: number;
  minimized: boolean;
  maximized: boolean;
  restoreRect?: Rect;
}
