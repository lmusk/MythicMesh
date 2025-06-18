'use client';

import { MouseEvent, useMemo, useState } from 'react';

//api
import { useGetCustomer } from 'api/customer';

// material-ui
import Stack from '@mui/material/Stack';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import { Alert, Button, CircularProgress } from '@mui/material';
import { Box } from '@mui/system';
import { Chip } from '@mui/material';

// third-party
import { ColumnDef } from '@tanstack/react-table';
import { format } from 'date-fns';

// project imports
import IconButton from 'components/@extended/IconButton';

import WithdrawTable from 'sections/apps/withdraw/WithdrawTable';

import currencyFormat from 'hooks/useCurrencyFormat';

// types
import { UserListType } from 'types/user';

// assets
import { CheckCircleOutlined, CloseCircleOutlined, CopyOutlined, InfoCircleOutlined, PlusCircleOutlined } from '@ant-design/icons';
import WithdrawApprovalModal from 'sections/apps/withdraw/Modal/ApprovalRemarkModal';
import WithdrawRejectModal from 'sections/apps/withdraw/Modal/RejectRemarkModal';
import WithdrawUTRModal from 'sections/apps/withdraw/Modal/UTRModal';

export default function WithdrawRequest() {
  const { customersLoading, customers: lists } = useGetCustomer();
  const [approveModal, setApproveModal] = useState<boolean>(false);
  const [rejectModal, setRejectModal] = useState<boolean>(false);
  const [utrModal, setUtrModal] = useState<boolean>(false);
  const [selectedCustomer, setSelectedCustomer] = useState<UserListType | null>(null);
  const [showCopyAlert, setShowCopyAlert] = useState(false);
  const [copiedUserName, setCopiedUserName] = useState('');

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
        header: 'Action',
        meta: {
          className: 'cell-center'
        },
        cell: () => {
          return (
            <Stack spacing={1}>
              <Button
                variant="contained"
                size="small"
                color="success"
                startIcon={<CheckCircleOutlined />}
                onClick={(e: MouseEvent<HTMLButtonElement>) => {
                  e.stopPropagation();
                  setApproveModal(true);
                }}
              >
                Approve
              </Button>
              <Button
                variant="contained"
                size="small"
                color="error"
                startIcon={<CloseCircleOutlined />}
                onClick={(e: MouseEvent<HTMLButtonElement>) => {
                  e.stopPropagation();
                  setRejectModal(true);
                }}
              >
                Reject
              </Button>
            </Stack>
          );
        }
      },
      {
        header: 'Username',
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
        header: 'UTR',
        accessorKey: 'utr',
        meta: {
          className: 'cell-center'
        },
        cell: ({ getValue }) => {
          const value = getValue() as number | undefined;
          return (
            <>
              {value != null ? (
                currencyFormat(value)
              ) : (
                <IconButton
                  color="success"
                  sx={{ width: '22px', height: '22px', fontSize: '1.2rem' }}
                  onClick={(e: MouseEvent<HTMLButtonElement>) => {
                    e.stopPropagation();
                    setUtrModal(true);
                  }}
                >
                  <PlusCircleOutlined />
                </IconButton>
              )}
            </>
          );
        }
      },
      {
        header: 'Withdraw Amount',
        accessorKey: 'withdraw',
        meta: {
          className: 'cell-center'
        },
        cell: ({ getValue }) => {
          const value = getValue() as number | undefined;
          return <>{value != null ? currencyFormat(value) : '-'}</>;
        }
      },
      {
        header: 'User Bank Details',
        meta: {
          className: 'cell-center'
        },
        cell: ({ row }) => {
          return (
            <Stack>
              <Typography variant="subtitle1" sx={{ fontSize: '13px' }}>
                {row.original.bank_name}
              </Typography>
              <Typography sx={{ fontSize: '11px' }}>{row.original.acc_no}</Typography>
              <Typography sx={{ fontSize: '11px' }} color="text.secondary">
                {row.original.acc_name}
              </Typography>
              <Typography sx={{ fontSize: '11px' }} color="text.secondary">
                {row.original.ifsc}
              </Typography>
            </Stack>
          );
        }
      },
      {
        header: 'Status',
        accessorKey: 'status',
        meta: {
          className: 'cell-center'
        },
        cell: (cell) => {
          switch (cell.getValue()) {
            case 1:
              return <Chip color="success" label="Success" size="small" variant="light" />;
            case 2:
              return <Chip color="info" label="Pending" size="small" variant="light" />;
            case 3:
            default:
              return <Chip color="error" label="Failed" size="small" variant="light" />;
          }
        }
      },
      {
        header: 'Reason',
        accessorKey: 'reason',
        meta: {
          className: 'cell-center'
        },
        cell: ({ getValue }) => {
          const value = getValue() as string | undefined;
          return <>{value != null ? value : ' '}</>;
        }
      },
      {
        header: 'Request Date',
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
        header: 'Approved/Declined',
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
        header: 'Action By',
        meta: {
          className: 'cell-center'
        },
        cell: ({ getValue }) => {
          const value = getValue() as string | undefined;
          return <>{value != null ? value : '-'}</>;
        }
      },
      {
        header: 'Transaction Id',
        accessorKey: 'transaction_id',
        meta: {
          className: 'cell-center'
        },
        cell: ({ getValue }) => {
          const value = getValue() as number | undefined;
          return <>{value != null ? value : '-'}</>;
        }
      },
      {
        header: 'Action Track',
        meta: {
          className: 'cell-center'
        },
        cell: ({ row }) => {
          return (
            <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'center', gap: 1 }}>
              <Tooltip title="Action Track">
                <IconButton variant="dashed" color="default" size="small" sx={{ width: '22px', height: '22px', fontSize: '0.75rem' }}>
                  <InfoCircleOutlined />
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
      <WithdrawTable
        {...{
          data: lists,
          columns,
          modalToggler: () => {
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
      <WithdrawApprovalModal open={approveModal} modalToggler={setApproveModal} customer={selectedCustomer} />
      <WithdrawRejectModal open={rejectModal} modalToggler={setRejectModal} customer={selectedCustomer} />
      <WithdrawUTRModal open={utrModal} modalToggler={setUtrModal} customer={selectedCustomer} />
    </>
  );
}
