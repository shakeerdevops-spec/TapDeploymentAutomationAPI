import { ObjectId } from 'mongodb';
import { z } from 'zod';

// Custom validator for MongoDB ObjectId
export const objectId = z.string().refine((id) => ObjectId.isValid(id), {
  message: 'Invalid ObjectId',
});

export const password = z
  .string()
  .min(6)
  .regex(/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,}/, {
    message:
      'Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character',
  });
