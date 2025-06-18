// assets
import DashboardOutlined from '@ant-design/icons/DashboardOutlined';

// type
import { NavItemType } from 'types/menu';

// icons
const icons = { dashboard: DashboardOutlined };

// ==============================|| MENU ITEMS - PAGES ||============================== //

const dashboard: NavItemType = {
  id: 'group-dashboard-loading',
  title: 'dashboard',
  type: 'group',
  children: [
    {
      id: 'dashboard1',
      title: 'dashboard',
      type: 'item',
      icon: icons.dashboard,
      url: '/',
      breadcrumbs: false
    }
  ]
};

export default dashboard;
