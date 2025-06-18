// material-ui
import Button from '@mui/material/Button';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import Divider from '@mui/material/Divider';
import FormControl from '@mui/material/FormControl';
import Grid from '@mui/material/Grid';
import InputLabel from '@mui/material/InputLabel';
import ListItemText from '@mui/material/ListItemText';
import MenuItem from '@mui/material/MenuItem';
import OutlinedInput from '@mui/material/OutlinedInput';
import Select, { SelectChangeEvent } from '@mui/material/Select';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { FormHelperText } from '@mui/material';

import { LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';

// third-party
import { merge } from 'lodash-es';
import * as Yup from 'yup';
import { useFormik, Form, FormikProvider } from 'formik';

// project imports
import IconButton from 'components/@extended/IconButton';

import { openSnackbar } from 'api/snackbar';

import currencyFormat from 'hooks/useCurrencyFormat';

// assets
import { CloseOutlined } from '@ant-design/icons';

// types
import { SnackbarProps } from 'types/snackbar';
import { UserListType } from 'types/user';

interface DepositTypeProps {
  value: string;
  label: string;
}

// constant
const getInitialValues = (customer: UserListType | null) => {
  const newCustomer = {
    type: 'main',
    amount: 0,
    utr: '',
    comment: ''
  };

  if (customer) {
    return merge({}, newCustomer, customer);
  }

  return newCustomer;
};

const DepositType: DepositTypeProps[] = [
  { value: 'main', label: 'Main' },
  { value: 'bonus', label: 'Bonus' }
];

// ==============================|| CUSTOMER Deposit - FORM ||============================== //

export default function FormUserDeposit({ customer, closeModal }: { customer: UserListType | null; closeModal: () => void }) {
  const DepositSchema = Yup.object().shape({
    type: Yup.string().required('Type is required'),
    amount: Yup.number().required('Amount is required'),
    utr: Yup.string().required('UTR is required').max(200),
    comment: Yup.string().max(500)
  });

  const formik = useFormik({
    initialValues: getInitialValues(customer!),
    validationSchema: DepositSchema,
    enableReinitialize: true,
    onSubmit: async (values, { setSubmitting }) => {
      const deposit = values;
      console.log(deposit, customer);
      const message = currencyFormat(deposit.amount) + ' deposited to ' + deposit.type + ' of ' + customer?.name + ' successfully';

      openSnackbar({
        open: true,
        message,
        variant: 'alert',
        alert: {
          color: 'success'
        }
      } as SnackbarProps);

      setSubmitting(false);
      closeModal();
    }
  });

  const { errors, touched, handleSubmit, isSubmitting, getFieldProps, setFieldValue } = formik;

  return (
    <>
      <FormikProvider value={formik}>
        <LocalizationProvider dateAdapter={AdapterDateFns}>
          <Form autoComplete="off" noValidate onSubmit={handleSubmit}>
            <Stack direction="row" alignItems="center" justifyContent="space-between">
              <DialogTitle sx={{ padding: '10px 20px' }}>Deposit</DialogTitle>
              <IconButton onClick={closeModal} color="error">
                <CloseOutlined />
              </IconButton>
            </Stack>
            <Divider />
            <DialogContent sx={{ p: 2 }}>
              <Grid container spacing={2}>
                <Grid size={{ xs: 12, md: 12 }}>
                  <Grid container spacing={2}>
                    <Grid size={{ xs: 12 }}>
                      <Typography variant="caption">Balance: {currencyFormat(customer?.balance)}</Typography>
                    </Grid>
                    <Grid size={{ xs: 12 }}>
                      <Stack sx={{ gap: 1 }}>
                        <InputLabel htmlFor="deposit-type">Type</InputLabel>
                        <FormControl fullWidth>
                          <Select
                            id="deposit-type"
                            displayEmpty
                            {...getFieldProps('type')}
                            onChange={(event: SelectChangeEvent<string>) => setFieldValue('type', event.target.value as string)}
                            input={<OutlinedInput id="select-type" placeholder="Sort by" />}
                            renderValue={(selected) => {
                              if (!selected) {
                                return <Typography variant="subtitle1">Type</Typography>;
                              }
                              const selectedType = DepositType.filter((item) => item.value === String(selected));
                              return (
                                <Typography variant="subtitle2">{selectedType.length > 0 ? selectedType[0].label : 'Main'}</Typography>
                              );
                            }}
                          >
                            {DepositType.map((column: DepositTypeProps) => (
                              <MenuItem key={column.value} value={column.value}>
                                <ListItemText primary={column.label} />
                              </MenuItem>
                            ))}
                          </Select>
                        </FormControl>
                        {touched.type && errors.type && (
                          <FormHelperText error id="standard-weight-helper-text-email-login" sx={{ pl: 1.75 }}>
                            {errors.type}
                          </FormHelperText>
                        )}
                      </Stack>
                    </Grid>
                    <Grid size={{ xs: 12 }}>
                      <Stack sx={{ gap: 1 }}>
                        <InputLabel htmlFor="customer-amount">Amount</InputLabel>
                        <TextField
                          fullWidth
                          id="customer-amount"
                          placeholder="Enter Amount"
                          required
                          {...getFieldProps('amount')}
                          error={Boolean(touched.amount && errors.amount)}
                          helperText={touched.amount && errors.amount}
                        />
                      </Stack>
                    </Grid>
                    <Grid size={{ xs: 12 }}>
                      <Stack sx={{ gap: 1 }}>
                        <InputLabel htmlFor="customer-utr">UTR Number</InputLabel>
                        <TextField
                          fullWidth
                          id="customer-utr"
                          placeholder="Enter UTR"
                          required
                          {...getFieldProps('utr')}
                          error={Boolean(touched.utr && errors.utr)}
                          helperText={touched.utr && errors.utr}
                        />
                      </Stack>
                    </Grid>
                    <Grid size={{ xs: 12 }}>
                      <Stack sx={{ gap: 1 }}>
                        <InputLabel htmlFor="customer-comment">Comment</InputLabel>
                        <TextField
                          fullWidth
                          multiline
                          rows={3}
                          id="customer-comment"
                          placeholder="Comment"
                          required
                          {...getFieldProps('comment')}
                          error={Boolean(touched.comment && errors.comment)}
                          helperText={touched.comment && errors.comment}
                        />
                      </Stack>
                    </Grid>
                  </Grid>
                </Grid>
              </Grid>
            </DialogContent>
            <Divider />
            <DialogActions sx={{ p: 2 }}>
              <Grid container justifyContent="space-between" alignItems="center" sx={{ width: 1 }}>
                <Grid></Grid>
                <Grid>
                  <Stack direction="row" sx={{ gap: 2, alignItems: 'center' }}>
                    <Button color="error" onClick={closeModal}>
                      Cancel
                    </Button>
                    <Button type="submit" variant="contained" disabled={isSubmitting}>
                      Deposit
                    </Button>
                  </Stack>
                </Grid>
              </Grid>
            </DialogActions>
          </Form>
        </LocalizationProvider>
      </FormikProvider>
    </>
  );
}
