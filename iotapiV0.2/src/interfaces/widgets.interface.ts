import { ObjectId } from '@src/models';

export interface IWidgets {
  i: string;
  x: number;
  y: number;
  w: number;
  h: number;
  minW?: number;
  maxW?: number;
  minH?: number;
  maxH?: number;
  static?: boolean;
  isDraggable?: boolean;
  isResizable?: boolean;
  moved?: boolean;
  dashboardId: ObjectId;
  status: string;
  title?: string;
  type?: string;
}
