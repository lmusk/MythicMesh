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

import currencyFormat from 'hooks/useCurrencyFormat';

// assets
import { CloseOutlined } from '@ant-design/icons';

// types
import { UserListType } from 'types/user';

// constant
const getInitialValues = (customer: UserListType | null) => {
  const newCustomer = {
    comment: ''
  };

  if (customer) {
    return merge({}, newCustomer, customer);
  }

  return newCustomer;
};

// ==============================|| CUSTOMER BONUS - FORM ||============================== //

export default function FormUserBonus({ customer, closeModal }: { customer: UserListType | null; closeModal: () => void }) {
  const BonusSchema = Yup.object().shape({
    comment: Yup.string().max(500)
  });

  const formik = useFormik({
    initialValues: getInitialValues(customer!),
    validationSchema: BonusSchema,
    enableReinitialize: true,
    onSubmit: async (values, { setSubmitting }) => {
      // const bonus = values;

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
              <DialogTitle sx={{ padding: '10px 20px' }}>Bonus</DialogTitle>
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
                      <Typography variant="caption">Bonus: {currencyFormat(customer?.bonus)}</Typography>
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
                      Submit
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
