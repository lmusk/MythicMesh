// assets
import UserOutlined from '@ant-design/icons/UserOutlined';
import TeamOutlined from '@ant-design/icons/TeamOutlined';

// type
import { NavItemType } from 'types/menu';

// icons
const icons = { UserOutlined, TeamOutlined };

// ==============================|| MENU ITEMS - PAGES ||============================== //

const Management: NavItemType = {
  id: 'group-management',
  title: 'management',
  type: 'group',
  children: [
    {
      id: 'user-management',
      title: 'user-management',
      type: 'collapse',
      icon: icons.UserOutlined,
      children: [
        {
          id: 'user-list',
          title: 'user-list',
          type: 'item',
          url: '/user-list',
          breadcrumbs: false
        }
      ]
    },
    {
      id: 'panel-management',
      title: 'panel-management',
      type: 'collapse',
      icon: icons.TeamOutlined,
      children: [
        {
          id: 'panel-list',
          title: 'panel-list',
          type: 'item',
          url: '/panel-list',
          breadcrumbs: false
        }
      ]
    }
  ]
};

export default Management;
