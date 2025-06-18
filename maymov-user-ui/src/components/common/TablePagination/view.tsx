import { Box, Button, SelectChangeEvent, Typography } from "@mui/material";

interface TablePaginationActionsProps {
  count: number;
  page: number;
  rowsPerPage: number;
  onPageChange: (event: React.MouseEvent<HTMLButtonElement>, newPage: number) => void;
}

function TablePaginationActions(props: TablePaginationActionsProps) {
  const { count, page, rowsPerPage, onPageChange } = props;

  const handleFirstPageButtonClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    onPageChange(event, 0);
  };

  const handleBackButtonClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    onPageChange(event, page - 1);
  };

  const handleNextButtonClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    onPageChange(event, page + 1);
  };

  const handleLastPageButtonClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    onPageChange(event, Math.max(0, Math.ceil(count / rowsPerPage) - 1));
  };

  return (
    <Box display="flex">
      <Button variant="outlined" onClick={handleFirstPageButtonClick} disabled={page === 0} aria-label="first page" sx={{ minWidth: '33px', color: '#0d6efd', background: '#ffffff', borderColor: '#dee2e6', borderRadius: 0, borderTopLeftRadius: '0.25rem', borderBottomLeftRadius: '0.25rem', padding: '.391rem .74rem' }}>&lt;&lt;</Button>
      <Button variant="outlined" onClick={handleBackButtonClick} disabled={page === 0} aria-label="previous page" sx={{  minWidth: '33px', color: '#0d6efd', background: '#ffffff', borderColor: '#dee2e6', borderRadius: 0, padding: '.391rem .74rem' }}>&lt;</Button>
      <Typography variant="body2" sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#ffffff', background: '#0d6efd', border: '1px solid #0d6efd', minWidth: '33px', padding: '.391rem .74rem' }}>{page + 1}</Typography>
      <Button variant="outlined" onClick={handleNextButtonClick} disabled={page >= Math.ceil(count / rowsPerPage) - 1} aria-label="next page" sx={{ minWidth: '33px', color: '#0d6efd', background: '#ffffff', borderColor: '#dee2e6', borderRadius: 0, padding: '.391rem .74rem' }}>&gt;</Button>
      <Button variant="outlined" onClick={handleLastPageButtonClick} disabled={page >= Math.ceil(count / rowsPerPage) - 1} aria-label="last page" sx={{ minWidth: '33px', color: '#0d6efd', background: '#ffffff', borderColor: '#dee2e6', borderRadius: 0, borderTopRightRadius: '0.25rem', borderBottomRightRadius: '0.25rem', padding: '.391rem .74rem' }}>&gt;&gt;</Button>
    </Box>
  );
}

export default function CustomPaginationActionsTable({ rows }) {
  const [page, setPage] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(5);

  const handleChangePage = (event: React.MouseEvent<HTMLButtonElement>, newPage: number) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event: SelectChangeEvent<number>) => {
    setRowsPerPage(Number(event.target.value));
    setPage(0);
  };

  // const totalPages = rowsPerPage > 0 ? Math.ceil(rows.length / rowsPerPage) : 1;

  return (
    <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', flexDirection: { xs: 'column', md: 'row' }, mt: 2, gap: 1 }}>
      <TablePaginationActions count={rows.length} page={page} rowsPerPage={rowsPerPage} onPageChange={handleChangePage} />
      {/* <TextField type="number" variant="outlined" size="small" value={page + 1} onChange={handleChangeRowsPerPage} sx={{ pr: '6px', mb: '4px', maxWidth: '100px', '& input': { maxWidth: '100px', padding: '7.5px 6px' } }} /> */}
    </Box>
  );
}