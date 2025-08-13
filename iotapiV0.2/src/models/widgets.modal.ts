import { STATUSES, STATUS_TYPE_ENUM } from '@src/constants';
import mongoose, { Document, Schema } from 'mongoose';

import { toJSON } from '@src/common/plugins';
import { IWidgets } from '@src/interfaces';

export interface IWidgetDocument extends IWidgets, Document {}

const widgetSchema = new Schema<IWidgetDocument>(
  {
    i: { type: String, required: true },
    x: { type: Number, required: true },
    y: { type: Number, required: true },
    w: { type: Number, required: true },
    h: { type: Number, required: true },
    minW: { type: Number, required: false },
    maxW: { type: Number, required: false },
    minH: { type: Number, required: false },
    maxH: { type: Number, required: false },
    static: { type: Boolean, required: false },
    isDraggable: { type: Boolean, required: false },
    isResizable: { type: Boolean, required: false },
    title: { type: String, required: false },
    type: { type: String, required: false },
    moved: { type: Boolean, required: false },
    dashboardId: {
      type: Schema.Types.ObjectId,
      ref: 'Dashboard',
      required: false,
      index: true,
    },
    status: {
      type: String,
      required: false,
      default: STATUSES.ACTIVE,
      enum: STATUS_TYPE_ENUM,
    },
  },
  {
    timestamps: true,
  },
);

widgetSchema.plugin(toJSON);
const WidgetsModel = mongoose.model<IWidgetDocument>('Widget', widgetSchema);
export default WidgetsModel;
