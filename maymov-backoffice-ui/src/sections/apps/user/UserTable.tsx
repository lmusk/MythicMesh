import { Fragment, useMemo, useState } from 'react';

// material-ui
import { alpha } from '@mui/material/styles';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';
import Stack from '@mui/material/Stack';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Box from '@mui/material/Box';
import { Grid } from '@mui/system';
import { TableFooter, TextField, Typography } from '@mui/material';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { DateTimePicker, LocalizationProvider } from '@mui/x-date-pickers';

// third-party
import {
  ColumnDef,
  HeaderGroup,
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  getPaginationRowModel,
  getFilteredRowModel,
  getExpandedRowModel,
  useReactTable,
  SortingState,
  FilterFn
} from '@tanstack/react-table';
import { rankItem } from '@tanstack/match-sorter-utils';
import { RowSelectionState } from '@tanstack/react-table';

// project imports
import ScrollX from 'components/ScrollX';
import MainCard from 'components/MainCard';

import currencyFormat from 'hooks/useCurrencyFormat';

import { CSVExport, DebouncedInput, HeaderSort, RowSelection, TablePagination } from 'components/third-party/react-table';

import ExpandingUserDetail from 'sections/apps/user/ExpandingUserDetail';

// types
import { UserListType } from 'types/user';
import { LabelKeyObject } from 'react-csv/lib/core';

// assets
import PlusOutlined from '@ant-design/icons/PlusOutlined';

const fuzzyFilter: FilterFn<UserListType> = (row, columnId, value, addMeta) => {
  // rank the item
  const itemRank = rankItem(row.getValue(columnId), value);

  // store the ranking info
  addMeta(itemRank);

  // return if the item should be filtered in/out
  return itemRank.passed;
};

interface Props {
  data: UserListType[];
  columns: ColumnDef<UserListType>[];
  modalToggler: () => void;
}

// ==============================|| REACT TABLE - LIST ||============================== //

export default function UserTable({ data, columns, modalToggler }: Props) {
  const [value, setValue] = useState('today');
  const [pendingDateRange, setPendingDateRange] = useState<{ from: Date | null; to: Date | null }>({
    from: null,
    to: null
  });

  const [appliedDateRange, setAppliedDateRange] = useState<{ from: Date | null; to: Date | null }>({
    from: null,
    to: null
  });

  const handlePendingFromChange = (newValue: Date | null) => {
    setPendingDateRange((prev) => ({ ...prev, from: newValue }));
  };

  const handlePendingToChange = (newValue: Date | null) => {
    setPendingDateRange((prev) => ({ ...prev, to: newValue }));
  };

  const applyDateFilter = () => {
    setAppliedDateRange(pendingDateRange);
  };

  const [sorting, setSorting] = useState<SortingState>([
    {
      id: 'id',
      desc: true
    }
  ]);
  const [rowSelection, setRowSelection] = useState<RowSelectionState>({});
  const [globalFilter, setGlobalFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState<number | undefined>(0);

  const filteredData = useMemo(() => {
    return data.filter((customer) => {
      const statusPass = !statusFilter || customer.status === statusFilter;

      const customerDate = new Date(customer.date);
      const fromPass = !appliedDateRange.from || customerDate >= appliedDateRange.from;
      const toPass = !appliedDateRange.to || customerDate <= appliedDateRange.to;

      return statusPass && fromPass && toPass;
    });
  }, [statusFilter, appliedDateRange, data]);

  const status = [
    {
      value: 'today',
      label: 'Today'
    },
    {
      value: 'yesterday',
      label: 'Yesterday'
    },
    {
      value: 'last7days',
      label: 'Last 7 Days'
    },
    {
      value: 'last15days',
      label: 'Last 15 Days'
    },
    {
      value: 'this-month',
      label: 'This Month'
    },
    {
      value: 'this-year',
      label: 'This Year'
    }
  ];

  const table = useReactTable({
    data: filteredData,
    columns,
    state: {
      sorting,
      rowSelection,
      globalFilter
    },
    enableRowSelection: true,
    onSortingChange: setSorting,
    onRowSelectionChange: setRowSelection,
    onGlobalFilterChange: setGlobalFilter,
    getRowCanExpand: () => true,
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getExpandedRowModel: getExpandedRowModel(),
    globalFilterFn: fuzzyFilter,
    debugTable: true
  });

  const headers: LabelKeyObject[] = [];
  columns.map(
    (columns) =>
      // @ts-expect-error Type 'string | undefined' is not assignable to type 'string'.
      columns.accessorKey &&
      headers.push({
        label: typeof columns.header === 'string' ? columns.header : 'Sr No.',
        // @ts-expect-error Type 'string | undefined' is not assignable to type 'string'.
        key: columns.accessorKey
      })
  );

  const totals = {
    balance: table.getRowModel().rows.reduce((sum, row) => sum + (row.original.balance || 0), 0),
    profitLoss: table.getRowModel().rows.reduce((sum, row) => sum + (row.original.profitLoss || 0), 0),
    deposit: table.getRowModel().rows.reduce((sum, row) => sum + (row.original.deposit || 0), 0),
    withdraw: table.getRowModel().rows.reduce((sum, row) => sum + (row.original.withdraw || 0), 0)
  };

  return (
    <>
      <Grid container alignItems="center" justifyContent="space-between" spacing={1} sx={{ mb: 2 }}>
        <Typography variant="h4">User List</Typography>
        <Grid container spacing={1}>
          <TextField
            id="standard-select-currency"
            size="small"
            select
            value={value}
            onChange={(e) => setValue(e.target.value)}
            sx={{ '& .MuiInputBase-input': { pt: '9px', pb: '4px', fontSize: '0.875rem' } }}
          >
            {status.map((option) => (
              <MenuItem key={option.value} value={option.value}>
                {option.label}
              </MenuItem>
            ))}
          </TextField>
          <LocalizationProvider dateAdapter={AdapterDateFns}>
            <Box sx={{ minHeight: '33px' }}>
              <DateTimePicker
                label="From"
                value={pendingDateRange.from}
                onChange={handlePendingFromChange}
                sx={{
                  '&.MuiPickersTextField-root': { flexDirection: 'row', alignItems: 'center' },
                  '& .MuiInputLabel-root.MuiInputLabel-shrink, .MuiInputLabel-root': {
                    position: 'static',
                    background: 'transparent',
                    marginLeft: 0,
                    transform: 'none',
                    padding: '0 8px',
                    lineHeight: '1rem'
                  },
                  '& .MuiPickersSectionList-root': { fontSize: '13px', padding: '6.5px 0', width: '160px', opacity: 1 },
                  '& .MuiPickersOutlinedInput-notchedOutline .css-kg5swy span': { display: 'none' }
                }}
              />
            </Box>
            <Box sx={{ minHeight: '33px' }}>
              <DateTimePicker
                label="To"
                value={pendingDateRange.to}
                onChange={handlePendingToChange}
                sx={{
                  '&.MuiPickersTextField-root': { flexDirection: 'row', alignItems: 'center' },
                  '& .MuiInputLabel-root.MuiInputLabel-shrink, .MuiInputLabel-root': {
                    position: 'static',
                    background: 'transparent',
                    marginLeft: 0,
                    transform: 'none',
                    padding: '0 8px',
                    lineHeight: '1rem'
                  },
                  '& .MuiPickersSectionList-root': { fontSize: '13px', padding: '6.5px 0', width: '160px', opacity: 1 },
                  '& .MuiPickersOutlinedInput-notchedOutline .css-kg5swy span': { display: 'none' }
                }}
              />
            </Box>
          </LocalizationProvider>
          <Button variant="outlined" sx={{ padding: '3px 15px' }} onClick={applyDateFilter}>
            Load
          </Button>
        </Grid>
      </Grid>
      <MainCard content={false}>
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          sx={(theme) => ({
            gap: 2,
            alignItems: 'center',
            justifyContent: 'space-between',
            p: 2,
            [theme.breakpoints.down('sm')]: { '& .MuiOutlinedInput-root, & .MuiFormControl-root': { width: '100%' } }
          })}
        >
          <Stack direction={{ xs: 'column', sm: 'row' }} sx={{ gap: 1, alignItems: 'center', width: { xs: '100%', sm: 'auto' } }}>
            <Select
              value={statusFilter}
              onChange={(event) => setStatusFilter(Number(event.target.value))}
              displayEmpty
              slotProps={{ input: { 'aria-label': 'Status Filter' } }}
              size="small"
            >
              <MenuItem value={0}>All Status</MenuItem>
              <MenuItem value={1}>Active (30)</MenuItem>
              <MenuItem value={2}>Suspended (40)</MenuItem>
            </Select>
            {/* <SelectColumnSorting {...{ getState: table.getState, getAllColumns: table.getAllColumns, setSorting }} /> */}
            <DebouncedInput
              value={globalFilter ?? ''}
              onFilterChange={(value) => setGlobalFilter(String(value))}
              placeholder={`Search ${data.length} records...`}
              size="small"
            />
          </Stack>
          <Stack direction="row" sx={{ gap: 2, alignItems: 'center' }}>
            <Typography sx={{ fontSize: '13px' }}>Total User: {table.getTotalSize()}</Typography>
            <Button variant="contained" size="small" startIcon={<PlusOutlined />} onClick={modalToggler}>
              Add Customer
            </Button>
            <CSVExport
              {...{
                data:
                  table.getSelectedRowModel().flatRows.map((row) => row.original).length === 0
                    ? data
                    : table.getSelectedRowModel().flatRows.map((row) => row.original),
                headers,
                filename: 'customer-list.csv'
              }}
            />
          </Stack>
        </Stack>
        <ScrollX>
          <Stack>
            <RowSelection selected={Object.keys(rowSelection).length} />
            <TableContainer>
              <Table>
                <TableHead>
                  {table.getHeaderGroups().map((headerGroup: HeaderGroup<any>) => (
                    <TableRow
                      key={headerGroup.id}
                      sx={{
                        '& .MuiTableCell-root:first-of-type': { paddingLeft: '12px' },
                        '& .MuiTableCell-root:last-of-type': { paddingRight: '12px' }
                      }}
                    >
                      {headerGroup.headers.map((header) => {
                        if (header.column.columnDef.meta !== undefined && header.column.getCanSort()) {
                          Object.assign(header.column.columnDef.meta, {
                            className: header.column.columnDef.meta.className + ' cursor-pointer prevent-select'
                          });
                        }

                        return (
                          <TableCell
                            key={header.id}
                            size="small"
                            {...header.column.columnDef.meta}
                            onClick={header.column.getToggleSortingHandler()}
                            {...(header.column.getCanSort() &&
                              header.column.columnDef.meta === undefined && { className: 'cursor-pointer prevent-select' })}
                            sx={{ fontSize: '12px', lineHeight: '14px', textAlign: 'center', textTransform: 'capitalize', p: '10px 8px' }}
                          >
                            {header.isPlaceholder ? null : (
                              <Stack direction="row" sx={{ gap: 1, alignItems: 'center' }}>
                                <Box>{flexRender(header.column.columnDef.header, header.getContext())}</Box>
                                {header.column.getCanSort() && <HeaderSort column={header.column} />}
                              </Stack>
                            )}
                          </TableCell>
                        );
                      })}
                    </TableRow>
                  ))}
                </TableHead>
                <TableBody>
                  {table.getRowModel().rows.map((row) => (
                    <Fragment key={row.id}>
                      <TableRow
                        sx={{
                          '& .MuiTableCell-root:first-of-type': { paddingLeft: '12px' },
                          '& .MuiTableCell-root:last-of-type': { paddingRight: '12px' }
                        }}
                      >
                        {row.getVisibleCells().map((cell) => (
                          <TableCell size="small" sx={{ fontSize: '12px' }} key={cell.id} {...cell.column.columnDef.meta}>
                            {flexRender(cell.column.columnDef.cell, cell.getContext())}
                          </TableCell>
                        ))}
                      </TableRow>
                      {row.getIsExpanded() && (
                        <TableRow
                          sx={(theme) => ({
                            bgcolor: alpha(theme.palette.primary.lighter, 0.1),
                            '&:hover': { bgcolor: `${alpha(theme.palette.primary.lighter, 0.1)} !important` }
                          })}
                        >
                          <TableCell size="small" colSpan={row.getVisibleCells().length} sx={{ p: '10px 8px' }}>
                            <ExpandingUserDetail data={row.original} />
                          </TableCell>
                        </TableRow>
                      )}
                    </Fragment>
                  ))}
                </TableBody>
                <TableFooter>
                  <TableRow>
                    <TableCell colSpan={3} size="small" sx={{ fontSize: '13px', fontWeight: 'bold' }}>
                      Total :
                    </TableCell>
                    {table
                      .getVisibleFlatColumns()
                      .slice(3)
                      .map((column) => {
                        const columnId = column.id;
                        let cellContent = '';
                        if (columnId === 'profitLoss') {
                          cellContent = `${currencyFormat(totals.profitLoss)}`;
                        } else if (columnId === 'balance') {
                          cellContent = `${currencyFormat(totals.balance)}`;
                        } else if (columnId === 'deposit') {
                          cellContent = `${currencyFormat(totals.deposit)}`;
                        } else if (columnId === 'withdraw') {
                          cellContent = `${currencyFormat(totals.withdraw)}`;
                        }

                        return (
                          <TableCell key={columnId} size="small" sx={{ fontSize: '13px', fontWeight: 'bold', textAlign: 'center' }}>
                            {cellContent}
                          </TableCell>
                        );
                      })}
                  </TableRow>
                </TableFooter>
              </Table>
            </TableContainer>
            <>
              <Divider />
              <Box sx={{ p: 2 }}>
                <TablePagination
                  {...{
                    setPageSize: table.setPageSize,
                    setPageIndex: table.setPageIndex,
                    getState: table.getState,
                    getPageCount: table.getPageCount
                  }}
                />
              </Box>
            </>
          </Stack>
        </ScrollX>
      </MainCard>
    </>
  );
}
