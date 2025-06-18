import { useState } from "react"
import { Box, Button, FormControl, TextField, MenuItem, Select, TableContainer, Table, TableHead, TableRow, TableCell, TableBody, Typography, FormLabel } from "@mui/material";
// import CustomPaginationActionsTable from "../../components/common/TablePagination/view";
import { FileExcel, FilePdf } from "react-bootstrap-icons";

function createData(
  date: string,
  sr_no: number,
  credit: number,
  debit: number | null,
  pts: number,
  remark: string
) {
  return { date, sr_no, credit, debit, pts, remark };
}

export default function AccountStatement() {
  const [reportType, setReportType] = useState("all");
  const [showEntries, setShowEntries] = useState(10);

  const rows = [
    createData('2025-05-01', 1, 0, 0, 9, 'Opening Balance'),
  ];

  const isEmpty = rows.length === 0 || rows.every(row =>
    !row.date && !row.sr_no && !row.credit && !row.debit && !row.pts && !row.remark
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
        <Typography variant="h1" sx={{ position: 'relative', fontSize: '18px', fontWeight: 400, color: '#444444', paddingLeft: '12px', '&:before': { content: '""', position: 'absolute', top: 0, left: 0, height: '100%', width: '3px', borderRadius: '4px', background: '#1475e1', display: 'block' } }}>Account Statement</Typography>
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
              <MenuItem sx={{ color: '#444444', '&:hover': { background: '#1475e1', color: '#ffffff' } }} value="dw">Deposit/Withdraw</MenuItem>
              <MenuItem sx={{ color: '#444444', '&:hover': { background: '#1475e1', color: '#ffffff' } }} value="sport">Sport</MenuItem>
              <MenuItem sx={{ color: '#444444', '&:hover': { background: '#1475e1', color: '#ffffff' } }} value="casino">Casino</MenuItem>
              <MenuItem sx={{ color: '#444444', '&:hover': { background: '#1475e1', color: '#ffffff' } }} value="tp">Third Party</MenuItem>
              <MenuItem sx={{ color: '#444444', '&:hover': { background: '#1475e1', color: '#ffffff' } }} value="sportbook">Sport Book</MenuItem>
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
                  <TableCell>Date</TableCell>
                  <TableCell>Sr no</TableCell>
                  <TableCell>Credit</TableCell>
                  <TableCell>Debit</TableCell>
                  <TableCell>Pts</TableCell>
                  <TableCell>Remark</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {isEmpty ?
                  <TableRow>
                    <TableCell colSpan={5}>No records found</TableCell>
                  </TableRow>
                  :
                  rows.map((row) => (
                    <TableRow key={row.sr_no}>
                      <TableCell>{row.date}</TableCell>
                      <TableCell>{row.sr_no}</TableCell>
                      <TableCell>{row.credit}</TableCell>
                      <TableCell>{row.debit}</TableCell>
                      <TableCell>{row.pts}</TableCell>
                      <TableCell>{row.remark}</TableCell>
                    </TableRow>
                  ))}
              </TableBody>
            </Table>
          </TableContainer>
          {/* <CustomPaginationActionsTable rows={rows} /> */}
        </Box>
      </Box>
    </>
  )
}