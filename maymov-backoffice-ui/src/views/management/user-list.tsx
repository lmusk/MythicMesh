'use client';

import { MouseEvent, useMemo, useState } from 'react';

//api
import { openSnackbar } from 'api/snackbar';
import { useGetCustomer } from 'api/customer';

// material-ui
import Stack from '@mui/material/Stack';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import { Alert, CircularProgress, Switch } from '@mui/material';
import { Box } from '@mui/system';

// third-party
import { ColumnDef } from '@tanstack/react-table';
import { format } from 'date-fns';

// project imports
import IconButton from 'components/@extended/IconButton';
import { IndeterminateCheckbox } from 'components/third-party/react-table';

import UserModal from 'sections/apps/user/Modal/UserModal';
import BonusModal from 'sections/apps/user/Modal/BonusModel';
import DepositModal from 'sections/apps/user/Modal/DepositModal';
import WithdrawModal from 'sections/apps/user/Modal/WithdrawModel';
import UserTable from 'sections/apps/user/UserTable';

import currencyFormat from 'hooks/useCurrencyFormat';

// types
import { UserListType } from 'types/user';
import { SnackbarProps } from 'types/snackbar';

// assets
import {
  AccountBookOutlined,
  BoldOutlined,
  CopyOutlined,
  DownloadOutlined,
  LineHeightOutlined,
  LockOutlined,
  UploadOutlined,
  UserOutlined
} from '@ant-design/icons';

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

export default function UserList() {
  const { customersLoading, customers: lists } = useGetCustomer();
  const [customerModal, setCustomerModal] = useState<boolean>(false);
  const [bonusModal, setBonusModal] = useState<boolean>(false);
  const [depositModal, setDepositModal] = useState<boolean>(false);
  const [withdrawModal, setWithdrawModal] = useState<boolean>(false);
  const [selectedCustomer, setSelectedCustomer] = useState<UserListType | null>(null);
  const [showCopyAlert, setShowCopyAlert] = useState(false);
  const [copiedUserName, setCopiedUserName] = useState('');

  const columns: ColumnDef<UserListType>[] = useMemo(
    () => [
      {
        id: 'select',
        header: ({ table }) => (
          <IndeterminateCheckbox
            sx={{ p: 0 }}
            {...{
              checked: table.getIsAllRowsSelected(),
              indeterminate: table.getIsSomeRowsSelected(),
              onChange: table.getToggleAllRowsSelectedHandler()
            }}
          />
        ),
        cell: ({ row }) => (
          <IndeterminateCheckbox
            sx={{ p: 0 }}
            {...{
              checked: row.getIsSelected(),
              disabled: !row.getCanSelect(),
              indeterminate: row.getIsSomeSelected(),
              onChange: row.getToggleSelectedHandler()
            }}
          />
        )
      },
      {
        header: 'Sr No.',
        accessorKey: 'id',
        enableSorting: false,
        meta: {
          className: 'cell-center'
        }
      },
      {
        header: 'User',
        accessorKey: 'name',
        cell: ({ row, getValue }) => {
          const name = getValue() as string;

          const handleAlert = () => {
            setCopiedUserName(name);
            setShowCopyAlert(true);
            setTimeout(() => {
              setShowCopyAlert(false);
            }, 3000);
          };

          return (
            <Stack direction="row" sx={{ gap: 0.5, textAlign: 'left', minWidth: '150px', justifyContent: 'space-between !important' }}>
              <Stack>
                <Typography variant="subtitle1" sx={{ fontSize: '13px' }}>
                  {name}
                </Typography>
                <Typography sx={{ fontSize: '11px' }}>{row.original.contact}</Typography>
                <Typography sx={{ fontSize: '11px' }} color="text.secondary">
                  {row.original.role}
                </Typography>
              </Stack>
              <IconButton
                color="default"
                sx={{ width: '22px', height: '22px', fontSize: '0.75rem' }}
                onClick={(e: MouseEvent<HTMLButtonElement>) => {
                  e.stopPropagation();
                  handleAlert();
                }}
              >
                <CopyOutlined />
              </IconButton>
            </Stack>
          );
        }
      },
      {
        header: 'Register Date',
        accessorKey: 'date',
        cell: ({ row }) => {
          const rawDate = row.original.date;
          if (typeof rawDate === 'string' || rawDate instanceof String) {
            const parts = String(rawDate).split('.');
            const day = parseInt(parts[0], 10);
            const month = parseInt(parts[1], 10) - 1;
            const year = parseInt(parts[2], 10);

            const date = new Date(year, month, day);

            const formatted = date ? format(new Date(date), 'dd/MM/yyyy hh:mm a') : '-';
            const DateSplit = formatted.split(' ');
            return (
              <>
                <Typography sx={{ fontSize: '11px', textAlign: 'center' }}>{DateSplit[0]}</Typography>
                <Typography sx={{ fontSize: '11px', textAlign: 'center' }}>{DateSplit[1] + ' ' + DateSplit[2]}</Typography>
              </>
            );
          } else {
            const formatted = rawDate ? format(new Date(rawDate), 'dd/MM/yyyy hh:mm a') : '-';
            const DateSplit = formatted.split(' ');
            return (
              <>
                <Typography sx={{ fontSize: '11px', textAlign: 'center' }}>{DateSplit[0]}</Typography>
                <Typography sx={{ fontSize: '11px', textAlign: 'center' }}>{DateSplit[1] + ' ' + DateSplit[2]}</Typography>
              </>
            );
          }
        }
      },
      {
        header: 'Balance',
        accessorKey: 'balance',
        meta: {
          className: 'cell-center'
        },
        cell: ({ getValue }) => {
          const value = getValue() as number | undefined;
          return <>{value != null ? currencyFormat(value) : '-'}</>;
        }
      },
      {
        header: 'Client P/L',
        accessorKey: 'profitLoss',
        meta: {
          className: 'cell-center'
        },
        cell: ({ getValue }) => {
          const value = getValue() as number | undefined;
          if (value == null) return <Typography color="text.secondary">-</Typography>;

          if (value < 0) {
            return <Typography color="error">{currencyFormat(Math.abs(value))}</Typography>;
          } else if (value > 0) {
            return <Typography color="success">{currencyFormat(value)}</Typography>;
          }
          return <Typography color="text.secondary">{currencyFormat(value)}</Typography>;
        }
      },
      {
        header: 'DMW',
        accessorKey: 'dmw',
        meta: {
          className: 'cell-center'
        },
        cell: ({ getValue }) => {
          const value = getValue() as number | undefined;
          return <>{value != null ? currencyFormat(value) : '-'}</>;
        }
      },
      {
        header: 'Deposit Amount (Count)',
        accessorKey: 'deposit',
        meta: {
          className: 'cell-center'
        },
        cell: ({ row, getValue }) => {
          const amount = getValue() as number | undefined;
          const count = row.original.count;

          return (
            <Stack>
              <Typography variant="subtitle1">{amount != null ? currencyFormat(amount) : '-'}</Typography>
              {count != null && <Typography sx={{ fontSize: '12px', textAlign: 'center' }}>[{count}]</Typography>}
            </Stack>
          );
        }
      },
      {
        header: 'Withdraw Amount (Count)',
        accessorKey: 'withdraw',
        meta: {
          className: 'cell-center'
        },
        cell: ({ row, getValue }) => {
          const amount = getValue() as number | undefined;
          const count = row.original.count;

          return (
            <Stack>
              <Typography variant="subtitle1">{amount != null ? currencyFormat(amount) : '-'}</Typography>
              {count != null && <Typography sx={{ fontSize: '12px', textAlign: 'center' }}>[{count}]</Typography>}
            </Stack>
          );
        }
      },
      {
        header: 'Bonus',
        accessorKey: 'bonus',
        meta: {
          className: 'cell-center'
        },
        cell: ({ getValue, row }) => {
          const value = getValue() as number | undefined;
          return (
            <>
              {value != null ? (
                <>
                  <Typography>{currencyFormat(value)}</Typography>
                  <Tooltip title="Bonus Lapse">
                    <IconButton
                      variant="dashed"
                      size="small"
                      sx={{ width: '22px', height: '22px', fontSize: '0.75rem', color: '#ffd666' }}
                      onClick={(e: MouseEvent<HTMLButtonElement>) => {
                        e.stopPropagation();
                        setSelectedCustomer(row.original);
                        setBonusModal(true);
                      }}
                    >
                      L
                    </IconButton>
                  </Tooltip>
                </>
              ) : (
                '-'
              )}
            </>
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
              <Tooltip title="Deposit">
                <IconButton
                  variant="dashed"
                  color="default"
                  size="small"
                  sx={{ width: '22px', height: '22px', fontSize: '0.75rem' }}
                  onClick={(e: MouseEvent<HTMLButtonElement>) => {
                    e.stopPropagation();
                    setSelectedCustomer(row.original);
                    setDepositModal(true);
                  }}
                >
                  <DownloadOutlined />
                </IconButton>
              </Tooltip>
              <Tooltip title="Withdraw">
                <IconButton
                  variant="dashed"
                  size="small"
                  sx={{ width: '22px', height: '22px', fontSize: '0.75rem', color: '#1890ff' }}
                  onClick={(e: MouseEvent<HTMLButtonElement>) => {
                    e.stopPropagation();
                    setSelectedCustomer(row.original);
                    setWithdrawModal(true);
                  }}
                >
                  <UploadOutlined />
                </IconButton>
              </Tooltip>
              <Tooltip title="Panel Transfer">
                <IconButton
                  variant="dashed"
                  size="small"
                  sx={{ width: '22px', height: '22px', fontSize: '0.75rem', color: '#1890ff' }}
                  onClick={(e: MouseEvent<HTMLButtonElement>) => {
                    e.stopPropagation();
                  }}
                >
                  P
                </IconButton>
              </Tooltip>
              <Tooltip title="Account Statement">
                <IconButton
                  variant="dashed"
                  color="info"
                  size="small"
                  sx={{ width: '22px', height: '22px', fontSize: '0.75rem' }}
                  onClick={(e: MouseEvent<HTMLButtonElement>) => {
                    e.stopPropagation();
                  }}
                >
                  <AccountBookOutlined />
                </IconButton>
              </Tooltip>
              <Tooltip title="Change Password">
                <IconButton
                  variant="dashed"
                  size="small"
                  sx={{ width: '22px', height: '22px', fontSize: '0.75rem', color: '#ffd666' }}
                  onClick={(e: MouseEvent<HTMLButtonElement>) => {
                    e.stopPropagation();
                  }}
                >
                  <LockOutlined />
                </IconButton>
              </Tooltip>
              <Tooltip title="Profile">
                <IconButton
                  variant="dashed"
                  size="small"
                  color={row.getIsExpanded() ? 'error' : 'secondary'}
                  sx={{ width: '22px', height: '22px', fontSize: '0.75rem' }}
                  onClick={row.getToggleExpandedHandler()}
                >
                  <UserOutlined />
                </IconButton>
              </Tooltip>
              <Tooltip title="Bet Lock">
                <IconButton
                  variant="dashed"
                  size="small"
                  color="primary"
                  sx={{ width: '22px', height: '22px', fontSize: '0.75rem' }}
                  onClick={(e: MouseEvent<HTMLButtonElement>) => {
                    e.stopPropagation();
                    // setSelectedCustomer(row.original);
                    // setCustomerModal(true);
                  }}
                >
                  <BoldOutlined />
                </IconButton>
              </Tooltip>
              <Tooltip title="Transfer Lock">
                <IconButton
                  variant="dashed"
                  size="small"
                  sx={{ width: '22px', height: '22px', fontSize: '0.75rem', color: '#ff7875' }}
                  onClick={(e: MouseEvent<HTMLButtonElement>) => {
                    e.stopPropagation();
                  }}
                >
                  <LineHeightOutlined />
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
      <UserTable
        {...{
          data: lists,
          columns,
          modalToggler: () => {
            setCustomerModal(true);
            setSelectedCustomer(null);
          }
        }}
      />
      {showCopyAlert && (
        <Alert
          variant="filled"
          severity="success"
          onClose={() => setShowCopyAlert(false)}
          sx={{ position: 'fixed', top: 80, right: 20, zIndex: 9999 }}
        >
          Copied {copiedUserName}!
        </Alert>
      )}
      <UserModal open={customerModal} modalToggler={setCustomerModal} customer={selectedCustomer} />
      <BonusModal open={bonusModal} modalToggler={setBonusModal} customer={selectedCustomer} />
      <DepositModal open={depositModal} modalToggler={setDepositModal} customer={selectedCustomer} />
      <WithdrawModal open={withdrawModal} modalToggler={setWithdrawModal} customer={selectedCustomer} />
    </>
  );
}
