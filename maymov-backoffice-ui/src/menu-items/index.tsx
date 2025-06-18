// project imports
import dashboard from './dashboard';
import management from './management';
import payments from './payment';
import administrator from './administrator';

// types
import { NavItemType } from 'types/menu';

// ==============================|| MENU ITEMS ||============================== //

const menuItems: { items: NavItemType[] } = {
  items: [dashboard, management, payments, administrator]
};

export default menuItems;
