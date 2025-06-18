import { superAdminId, superPermissionId } from '../config';
import { Permission, User, Sidebar } from '../models';
import { userStatus } from '../config/status'

const permissions = [
  {
    title: 'superadmin',
    order: 0,
    parentId: '0',
    id: '9040680',
    _id: superPermissionId
  }
];

const users = [
  {
    username: 'superadmin',
    email: 'superadmin@gmail.com',
    password: 'Galaxy123$',
    firstname: 'super',
    lastname: 'admin',
    status: userStatus.ACTIVE,
    mobilenumber: '911111111111',
    isDelete: false,
  }
];

const sidebars: any[] = [
  {
    roles: {
      [superPermissionId]: true
    },
    navLink: '/home',
    id: '11111',
    icon: 'tabler:smart-home',
    title: 'Home',
    status: true,
    pid: '0',
    children: [],
    order: 0
  },
  {
    roles: {
      [superPermissionId]: true
    },
    navLink: '/user_manage',
    id: '44444',
    icon: 'tabler:user',
    title: 'User Manage',
    status: true,
    pid: '0',
    children: [],
    order: 1
  },
  {
    roles: {
      [superPermissionId]: true
    },
    navLink: '/player_manage',
    id: '55555',
    icon: 'tabler:user',
    title: 'Player Manage',
    status: true,
    pid: '0',
    children: [],
    order: 2
  },
  {
    roles: {
      [superPermissionId]: true
    },
    navLink: '/permission',
    id: '22222',
    icon: 'tabler:mail',
    title: 'Permissions',
    status: true,
    pid: '0',
    children: [],
    order: 3
  },
  {
    roles: {
      [superPermissionId]: true
    },
    navLink: '/sidebar_manage',
    id: '333333',
    icon: 'tabler:shield',
    title: 'SideBar Manage',
    status: true,
    pid: '0',
    children: [],
    order: 4
  }
];

export const migratePermission = async (): Promise<boolean> => {
  await Permission.deleteMany({});
  await Permission.insertMany(permissions);
  return true;
};

export const migrateUsers = async (): Promise<boolean> => {
  await User.deleteMany({});
  for (const i in users) {
    await User.create(users[i]);
  }
  return true;
};

export const migrateSidebars = async (): Promise<boolean> => {
  await Sidebar.deleteMany({});
  await Sidebar.insertMany(sidebars);
  return true;
};
