// material-ui
import Button from '@mui/material/Button';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import Divider from '@mui/material/Divider';
import Grid from '@mui/material/Grid';
import InputLabel from '@mui/material/InputLabel';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';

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

// constant
const getInitialValues = (customer: UserListType | null) => {
  const newCustomer = {
    amount: 0,
    utr: '',
    comment: ''
  };

  if (customer) {
    return merge({}, newCustomer, customer);
  }

  return newCustomer;
};

// ==============================|| CUSTOMER WITHDRAW - FORM ||============================== //

export default function FormUserWithdraw({ customer, closeModal }: { customer: UserListType | null; closeModal: () => void }) {
  const WithdrawSchema = Yup.object().shape({
    amount: Yup.number().required('Amount is required'),
    utr: Yup.string().max(200),
    comment: Yup.string().max(500)
  });

  const formik = useFormik({
    initialValues: getInitialValues(customer!),
    validationSchema: WithdrawSchema,
    enableReinitialize: true,
    onSubmit: async (values, { setSubmitting }) => {
      const withdraw = values;
      const message = currencyFormat(withdraw.amount) + ' withdrawn successfully';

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

  const { errors, touched, handleSubmit, isSubmitting, getFieldProps } = formik;

  return (
    <>
      <FormikProvider value={formik}>
        <LocalizationProvider dateAdapter={AdapterDateFns}>
          <Form autoComplete="off" noValidate onSubmit={handleSubmit}>
            <Stack direction="row" alignItems="center" justifyContent="space-between">
              <DialogTitle sx={{ padding: '10px 20px' }}>Withdraw</DialogTitle>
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
                      <Typography variant="caption">Available Balance: {currencyFormat(customer?.balance)}</Typography>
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
                      Withdraw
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
