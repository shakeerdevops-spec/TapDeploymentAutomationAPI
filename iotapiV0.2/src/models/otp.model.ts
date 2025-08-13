import mongoose, { Document, Model, Schema } from 'mongoose';

import { IOtp } from '@src/interfaces';
import { toJSON } from '@src/common/plugins';

export interface IOtpDocument extends IOtp, Document {}

const otpSchema = new Schema<IOtpDocument>(
  {
    email: {
      type: String,
      required: true,
    },
    otp: {
      type: Number,
      required: true,
    },
    otpExpiryTime: {
      type: Number,
      required: true,
    },
    verified: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  },
);

otpSchema.pre('save', function (next) {
  const model = this.constructor as Model<IOtpDocument>;
  if (this.verified === false) {
    model
      .updateMany({ email: this.email }, { $set: { verified: true } })
      .then(() => next())
      .catch((err: Error) => {
        next(err);
      });
  } else {
    next();
  }
});

otpSchema.plugin(toJSON);

const OtpModel = mongoose.model<IOtpDocument>('Otp', otpSchema);
export default OtpModel;
