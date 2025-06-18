// assets
import DollarOutlined from '@ant-design/icons/DollarOutlined';

// type
import { NavItemType } from 'types/menu';

// icons
const icons = { DollarOutlined };

// ==============================|| MENU ITEMS - Payments ||============================== //

const payments: NavItemType = {
  id: 'group-payments',
  title: 'payments',
  type: 'group',
  children: [
    {
      id: 'payments',
      title: 'payments',
      type: 'collapse',
      icon: icons.DollarOutlined,
      children: [
        {
          id: 'deposit-requests',
          title: 'deposit-requests',
          type: 'item',
          url: '/deposit-requests',
          breadcrumbs: false
        },
        {
          id: 'withdraw-request',
          title: 'withdraw-request',
          type: 'item',
          url: '/withdraw-request',
          breadcrumbs: false
        },
        {
          id: 'transfer-request',
          title: 'transfer-request',
          type: 'item',
          url: '/transfer-request',
          breadcrumbs: false
        },
        {
          id: 'bank-list',
          title: 'bank-list',
          type: 'item',
          url: '/bank-list',
          breadcrumbs: false
        }
      ]
    }
  ]
};

export default payments;
