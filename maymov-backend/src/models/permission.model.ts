import { Document, model, Schema, Model } from 'mongoose';
import { paginate, toJSON } from './plugins';
import { Pagination } from 'index';

export interface IPermission extends Document {
  title: string;
  order: number;
  parentId: string;
  id: number;
}

interface PermissionModel extends Model<IPermission> {
  paginate: (
    filter: object,
    options?: object
  ) => Promise<Pagination<IPermission>>;
}

const permissionSchema = new Schema<IPermission, PermissionModel>(
  {
    title: {
      type: String,
      required: true
    },
    order: {
      type: Number,
      required: true
    },
    parentId: {
      type: String,
      required: true
    },
    id: {
      type: Number,
      required: true
    }
  },
  {
    timestamps: true
  }
);

// add plugin that converts mongoose to json
permissionSchema.plugin(toJSON);
permissionSchema.plugin(paginate);

export const Permission = model<IPermission, PermissionModel>(
  'permissions',
  permissionSchema
);
