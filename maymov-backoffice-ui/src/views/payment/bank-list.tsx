'use client';

import { MouseEvent, useMemo, useState } from 'react';

//api
import { useGetCustomer } from 'api/bank';
import { openSnackbar } from 'api/snackbar';

// material-ui
import Stack from '@mui/material/Stack';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import { CircularProgress } from '@mui/material';
import { Box } from '@mui/system';

// third-party
import { ColumnDef } from '@tanstack/react-table';

// project imports
import IconButton from 'components/@extended/IconButton';

import BankModal from 'sections/apps/bank/Modal/Bankmodal';
import BankTable from 'sections/apps/bank/BankTable';

// types
import { BankListType } from 'types/bank';
import { SnackbarProps } from 'types/snackbar';

// assets
import { EditOutlined } from '@ant-design/icons';
import { Switch } from '@mui/material';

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

export default function BankList() {
  const { customersLoading, customers: lists } = useGetCustomer();
  const [bankModal, setBankModal] = useState<boolean>(false);
  const [selectedCustomer, setSelectedCustomer] = useState<BankListType | null>(null);

  const columns: ColumnDef<BankListType>[] = useMemo(
    () => [
      {
        header: '#',
        accessorKey: 'id',
        enableSorting: false,
        meta: {
          className: 'cell-center'
        }
      },
      {
        header: 'Display Order',
        enableSorting: false,
        meta: {
          className: 'cell-center'
        }
      },
      {
        header: 'Name',
        accessorKey: 'name',
        cell: ({ row, getValue }) => {
          const name = getValue() as string;

          return (
            <Stack>
              <Typography variant="subtitle1" sx={{ fontSize: '13px' }}>
                {name}
              </Typography>
              <Typography sx={{ fontSize: '11px' }}>{row.original.contact}</Typography>
              <Typography sx={{ fontSize: '11px' }} color="text.secondary">
                {row.original.role}
              </Typography>
            </Stack>
          );
        }
      },
      {
        header: 'Credentials',
        meta: {
          className: 'cell-center'
        },
        cell: ({ getValue }) => {
          const value = getValue() as string | undefined;
          return <>{value != null ? value : ' '}</>;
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
                  color="default"
                  size="small"
                  sx={{ width: '22px', height: '22px', fontSize: '0.75rem' }}
                  onClick={(e: MouseEvent<HTMLButtonElement>) => {
                    e.stopPropagation();
                    setSelectedCustomer(row.original);
                    setBankModal(true);
                  }}
                >
                  <EditOutlined />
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
      <BankTable
        {...{
          data: lists,
          columns,
          modalToggler: () => {
            setSelectedCustomer(null);
            setBankModal(true);
          }
        }}
      />
      <BankModal open={bankModal} modalToggler={setBankModal} bank={selectedCustomer} />
    </>
  );
}
