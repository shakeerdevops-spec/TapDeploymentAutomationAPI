import { Schema } from 'mongoose';

const removePrivateFields = (obj: any, path: string[], index: number) => {
  if (index === path.length - 1) {
    delete obj[path[index]];
    return;
  }
  if (obj[path[index]]) {
    removePrivateFields(obj[path[index]], path, index + 1);
  }
};

// Plugin to customize JSON output
const toJSONPlugin = (schema: Schema) => {
  let transform: (doc: any, ret: any, options: any) => any | undefined = (schema as any).options.toJSON?.transform;

  schema.set('toJSON', {
    transform: (doc: any, ret: any, options: any) => {
      // Remove fields specified as private
      Object.keys(schema.paths).forEach((path) => {
        if (schema.paths[path].options && schema.paths[path].options.private) {
          removePrivateFields(ret, path.split('.'), 0);
        }
      });

      // Customize output
      ret.id = ret._id.toString();
      delete ret._id;
      delete ret.__v;
      delete ret.createdAt;
      delete ret.updatedAt;

      // Call the existing transform function if present
      if (transform) {
        return transform(doc, ret, options);
      }

      return ret;
    },
  });
};

export default toJSONPlugin;
