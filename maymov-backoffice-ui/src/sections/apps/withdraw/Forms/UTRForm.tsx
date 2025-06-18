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

import { LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';

// third-party
import { merge } from 'lodash-es';
import * as Yup from 'yup';
import { useFormik, Form, FormikProvider } from 'formik';

// project imports
import IconButton from 'components/@extended/IconButton';

// assets
import { CloseOutlined } from '@ant-design/icons';

// types
import { UserListType } from 'types/user';

// constant
const getInitialValues = (customer: UserListType | null) => {
  const newCustomer = {
    utr: ''
  };

  if (customer) {
    return merge({}, newCustomer, customer);
  }

  return newCustomer;
};

// ==============================|| Approval Remark - FORM ||============================== //

export default function WithdrawUTRForm({ customer, closeModal }: { customer: UserListType | null; closeModal: () => void }) {
  const utrSchema = Yup.object().shape({
    remark: Yup.string().required('UTR is required').max(200)
  });

  const formik = useFormik({
    initialValues: getInitialValues(customer!),
    validationSchema: utrSchema,
    enableReinitialize: true,
    onSubmit: async (values, { setSubmitting }) => {
      const deposit = values;
      console.log(deposit, customer);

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
              <DialogTitle sx={{ padding: '10px 20px' }}>Add UTR</DialogTitle>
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
                      <Stack sx={{ gap: 1 }}>
                        <InputLabel htmlFor="reject-remark">Add UTR</InputLabel>
                        <TextField
                          fullWidth
                          id="reject-remark"
                          placeholder="Enter UTR"
                          required
                          {...getFieldProps('rejection-remark')}
                          error={Boolean(touched.utr && errors.utr)}
                          helperText={touched.utr && errors.utr}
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
                    <Button type="submit" color="info" variant="outlined" disabled={isSubmitting}>
                      Save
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
