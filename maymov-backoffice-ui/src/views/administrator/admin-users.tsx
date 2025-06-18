'use client';

import { MouseEvent, useMemo, useState } from 'react';

//api
import { openSnackbar } from 'api/snackbar';
import { useGetCustomer } from 'api/customer';

// material-ui
import Stack from '@mui/material/Stack';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import { CircularProgress, Switch } from '@mui/material';
import { Box } from '@mui/system';

// third-party
import { ColumnDef } from '@tanstack/react-table';

// project imports
import IconButton from 'components/@extended/IconButton';

import AdminUsersTable from 'sections/apps/admin-users/AdminUserTable';
import AdminModal from 'sections/apps/admin-users/Modal/AdminModal';

// types
import { UserListType } from 'types/user';
import { SnackbarProps } from 'types/snackbar';

// assets
import { DesktopOutlined, EditOutlined, FileTextOutlined } from '@ant-design/icons';

const StatusSwitchCell = ({ row }: { row: any }) => {
  const [isActive, setIsActive] = useState(row.original.status === 1);
  const handleStatusSwitch = (event: React.ChangeEvent<HTMLInputElement>) => {
    event.stopPropagation();
    const newStatus = event.target.checked;
    setIsActive(newStatus);

    openSnackbar({
      open: true,
      message: newStatus ? 'User is Active' : 'User is Suspended',
      variant: 'alert',
      alert: {
        color: newStatus ? 'success' : 'error'
      }
    } as SnackbarProps);
  };

  return <Switch checked={isActive} size="small" color="success" onChange={handleStatusSwitch} />;
};

export default function AdminUsers() {
  const { customersLoading, customers: lists } = useGetCustomer();
  const [customerModal, setCustomerModal] = useState<boolean>(false);
  const [selectedCustomer, setSelectedCustomer] = useState<UserListType | null>(null);

  const columns: ColumnDef<UserListType>[] = useMemo(
    () => [
      {
        header: 'Sr No.',
        accessorKey: 'id',
        enableSorting: false,
        meta: {
          className: 'cell-center'
        }
      },
      {
        header: 'Username',
        accessorKey: 'name',
        cell: ({ getValue }) => {
          const name = getValue() as string;

          return (
            <Typography variant="subtitle1" sx={{ fontSize: '13px' }}>
              {name}
            </Typography>
          );
        }
      },
      {
        header: 'Role Name',
        accessorKey: 'role',
        cell: ({ getValue }) => {
          const name = getValue() as string;

          return (
            <Typography variant="subtitle1" sx={{ fontSize: '13px' }}>
              {name}
            </Typography>
          );
        }
      },
      {
        header: 'Status',
        accessorKey: 'status',
        meta: {
          className: 'cell-center'
        },
        cell: ({ row }) => <StatusSwitchCell row={row} />
      },
      {
        header: 'Actions',
        meta: {
          className: 'cell-center'
        },
        enableSorting: false,
        cell: ({ row }) => {
          return (
            <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'center', gap: 1 }}>
              <Tooltip title="Edit">
                <IconButton
                  variant="dashed"
                  size="small"
                  sx={{ width: '22px', height: '22px', fontSize: '0.75rem', color: '#1890ff' }}
                  onClick={(e: MouseEvent<HTMLButtonElement>) => {
                    e.stopPropagation();
                    setSelectedCustomer(row.original);
                    setCustomerModal(true);
                  }}
                >
                  <EditOutlined />
                </IconButton>
              </Tooltip>
            </Stack>
          );
        }
      },
      {
        header: 'Activity',
        meta: {
          className: 'cell-center'
        },
        enableSorting: false,
        cell: ({ row }) => {
          return (
            <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'center', gap: 1 }}>
              <Tooltip title="Activity">
                <IconButton
                  variant="dashed"
                  size="small"
                  color="info"
                  sx={{ width: '22px', height: '22px', fontSize: '0.75rem' }}
                  onClick={(e: MouseEvent<HTMLButtonElement>) => {
                    e.stopPropagation();
                  }}
                >
                  <FileTextOutlined />
                </IconButton>
              </Tooltip>
            </Stack>
          );
        }
      },
      {
        header: 'Whitelist IP',
        meta: {
          className: 'cell-center'
        },
        enableSorting: false,
        cell: () => {
          return (
            <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'center', gap: 1 }}>
              <Tooltip title="IP Address: 194.64.21.1">
                <IconButton variant="dashed" size="small" color="primary" sx={{ width: '22px', height: '22px', fontSize: '0.75rem' }}>
                  <DesktopOutlined />
                </IconButton>
              </Tooltip>
            </Stack>
          );
        }
      }
    ],
    []
  );

  if (customersLoading)
    return (
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', flex: 1 }}>
        <CircularProgress />
      </Box>
    );

  return (
    <>
      <AdminUsersTable
        {...{
          data: lists,
          columns,
          modalToggler: () => {
            setCustomerModal(true);
            setSelectedCustomer(null);
          }
        }}
      />
      <AdminModal open={customerModal} modalToggler={setCustomerModal} customer={selectedCustomer} />
    </>
  );
}
