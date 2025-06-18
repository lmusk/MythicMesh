// assets
import DeploymentUnitOutlined from '@ant-design/icons/DeploymentUnitOutlined';

// type
import { NavItemType } from 'types/menu';

// icons
const icons = { DeploymentUnitOutlined };

// ==============================|| MENU ITEMS - PAGES ||============================== //

const administrator: NavItemType = {
  id: 'group-admin',
  title: 'administrator',
  type: 'group',
  children: [
    {
      id: 'administrator',
      title: 'administrator',
      type: 'collapse',
      icon: icons.DeploymentUnitOutlined,
      children: [
        {
          id: 'admin-users',
          title: 'admin-users',
          type: 'item',
          url: '/admin-users',
          breadcrumbs: false
        },
        {
          id: 'roles-permission',
          title: 'roles-permission',
          type: 'item',
          url: '/roles-permission',
          breadcrumbs: false
        },
        {
          id: 'page-permission',
          title: 'page-permission',
          type: 'item',
          url: '/page-permission',
          breadcrumbs: false
        }
      ]
    }
  ]
};

export default administrator;
