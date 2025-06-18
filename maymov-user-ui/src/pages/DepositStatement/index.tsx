import { useState } from "react"
import { Box, Button, FormControl, TextField, MenuItem, Select, TableContainer, Table, TableHead, TableRow, TableCell, TableBody, Typography, FormLabel } from "@mui/material";
import CustomPaginationActionsTable from "../../components/common/TablePagination/view";
import { FileExcel, FilePdf } from "react-bootstrap-icons";

function createData(
  amount: number,
  phone: number,
  date: string,
  screenshot: string,
  status: string,
  user_name: string
) {
  return { amount, phone, date, screenshot, status, user_name };
}

export default function DepositStatement() {
  const [reportType, setReportType] = useState("all");
  const [showEntries, setShowEntries] = useState(10);

  const rows = [
    createData(500, 7069278481, 'May 3, 2025', 'https://ik.imagekit.io/bmaxmbpyx/https://metabets.club/api/upload/image/1bb3349d-3b68-4e00-b379-9d89a0a2bb24.png', 'pending', 'pinkmonster'),
  ];

  const isEmpty = rows.length === 0 || rows.every(row =>
    !row.amount && !row.phone && !row.date && !row.status && !row.user_name
  );

  const handleReportTypeChange = (event) => {
    setReportType(event.target.value);
  };
  const handleShowEntry = (event) => {
    setShowEntries(event.target.value);
  };

  return (
    <>
      <Box sx={{ display: 'flex', alignItems: 'start', justifyContent: 'space-between', flexDirection: { xs: 'column', md: 'row' }, gap: '14px', mb: '20px' }}>
        <Typography variant="h1" sx={{ position: 'relative', fontSize: '18px', fontWeight: 400, color: '#444444', paddingLeft: '12px', '&:before': { content: '""', position: 'absolute', top: 0, left: 0, height: '100%', width: '3px', borderRadius: '4px', background: '#1475e1', display: 'block' } }}>Deposit Statement</Typography>
        <TextField placeholder="Search" type="text" variant="outlined" size="small" sx={{ width: { xs: '100%', md: '230px' }, '& input': { border: '1px solid #cccccc', borderRadius: '.25rem', color: '#444444', padding: '9px 10px', '&:hover, &:focus': { borderColor: '#b5b5b5' } }, '& .MuiOutlinedInput-notchedOutline': { display: 'none' } }} />
      </Box>
      <Box sx={{ flex: '1 1 auto' }}>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center' }}>
          <TextField type="date" variant="outlined" size="small" label="From" InputLabelProps={{ shrink: true }} sx={{ '& .MuiInputLabel-root': { fontSize: '14px', color: '#444444', mb: '2px' }, pr: '6px', mb: '4px', mt: '8px', width: { xs: '50%', md: '25%' }, maxWidth: { xs: '50%', md: 'auto' }, '& input': { color: '#444444', border: '1px solid #cccccc', borderRadius: '.25rem', minWidth: 'auto', minHeight: '22px', padding: '9px 6px' }, '& .MuiOutlinedInput-notchedOutline': { display: 'none' } }} />
          <TextField type="date" variant="outlined" size="small" label="To" InputLabelProps={{ shrink: true }} sx={{ '& .MuiInputLabel-root': { fontSize: '14px', color: '#444444', mb: '2px' }, pl: '6px', pr: { xs: 0, md: '6px' }, mb: '4px', mt: '8px', width: { xs: '50%', md: '25%' }, maxWidth: { xs: '50%', md: 'auto' }, '& input': { color: '#444444', border: '1px solid #cccccc', borderRadius: '.25rem', minWidth: 'auto', minHeight: '22px', padding: '9px 6px' }, '& .MuiOutlinedInput-notchedOutline': { display: 'none' } }} />
          <FormControl variant="outlined" size="small" sx={{ px: { xs: 0, sm: '5px' }, mb: '4px', mt: '8px', width: { xs: '100%', md: '25%' } }}>
            <FormLabel sx={{ fontSize: '14px', color: '#444444', mb: '2px', '&.Mui-focused': { color: '#444444' } }}>Type</FormLabel>
            <Select labelId="report-type-label" value={reportType} onChange={handleReportTypeChange} sx={{ borderColor: '#cccccc', color: '#444444', '& .MuiSelect-select': { minHeight: '22px !important', padding: '9px 6px' } }}>
              <MenuItem sx={{ color: '#444444', '&:hover': { background: '#1475e1', color: '#ffffff' } }} value="all">All</MenuItem>
              <MenuItem sx={{ color: '#444444', '&:hover': { background: '#1475e1', color: '#ffffff' } }} value="pending">Pending</MenuItem>
              <MenuItem sx={{ color: '#444444', '&:hover': { background: '#1475e1', color: '#ffffff' } }} value="in-progress">In-Process</MenuItem>
              <MenuItem sx={{ color: '#444444', '&:hover': { background: '#1475e1', color: '#ffffff' } }} value="approved">Approved</MenuItem>
              <MenuItem sx={{ color: '#444444', '&:hover': { background: '#1475e1', color: '#ffffff' } }} value="rejected">Rejected</MenuItem>
            </Select>
          </FormControl>
          {/* Submit Button */}
          <FormControl sx={{ px: { xs: 0, md: '5px' }, width: { xs: '100%', md: '25%' }, mt: { xs: '8px', md: '26px' } }}>
            <Button variant="contained" sx={{ fontWeight: 500, color: '#ffffff', lineHeight: 1.5, minWidth: '118px', maxWidth: '118px', background: '#1475e1', borderRadius: '4px', padding: '9.5px 16px' }}>
              Submit
            </Button>
          </FormControl>
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', m: '20px 0' }}>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <Box component="span" sx={{ color: '#444444', mr: '0.5rem' }}>Show</Box>
            <FormControl variant="outlined" size="small" sx={{ mb: '4px', minWidth: '76px' }}>
              <Select labelId="report-type-label" value={showEntries} onChange={handleShowEntry} sx={{ color: '#444444' }}>
                <MenuItem value={10} sx={{ color: '#444444', '&:hover': { background: '#1475e1', color: '#ffffff' } }}>10</MenuItem>
                <MenuItem value={20} sx={{ color: '#444444', '&:hover': { background: '#1475e1', color: '#ffffff' } }}>20</MenuItem>
                <MenuItem value={30} sx={{ color: '#444444', '&:hover': { background: '#1475e1', color: '#ffffff' } }}>30</MenuItem>
                <MenuItem value={40} sx={{ color: '#444444', '&:hover': { background: '#1475e1', color: '#ffffff' } }}>40</MenuItem>
              </Select>
            </FormControl>
            <Box component="span" sx={{ color: '#444444', ml: '0.5rem' }}>Entries</Box>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: '5px', color: '#000000' }}>
            <FilePdf size={25} />
            <FileExcel size={25} />
          </Box>
        </Box>
        <Box>
          <TableContainer sx={{ pb: '18px' }}>
            <Table sx={{ fontSize: '14px', color: '#444444', backgroundColor: '#ebebeb' }}>
              <TableHead>
                <TableRow>
                  <TableCell>Amount</TableCell>
                  <TableCell>Phone</TableCell>
                  <TableCell>Date</TableCell>
                  <TableCell>Screenshot</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>User Name</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {isEmpty ?
                  <TableRow>
                    <TableCell colSpan={5}>No records found</TableCell>
                  </TableRow>
                  :
                  rows.map((row) => (
                    <TableRow key={row.phone}>
                      <TableCell align="center">{row.amount}</TableCell>
                      <TableCell align="center">{row.phone}</TableCell>
                      <TableCell align="center">{row.date}</TableCell>
                      <TableCell align="center"><Box component="img" width="40px" src={row.screenshot} alt={row.user_name} sx={{ mx: 'auto' }} /></TableCell>
                      <TableCell align="center">{row.status}</TableCell>
                      <TableCell align="center">{row.user_name}</TableCell>
                    </TableRow>
                  ))
                }
              </TableBody>
            </Table>
          </TableContainer>
          <CustomPaginationActionsTable rows={rows} />
        </Box>
      </Box>
    </>
  )
}