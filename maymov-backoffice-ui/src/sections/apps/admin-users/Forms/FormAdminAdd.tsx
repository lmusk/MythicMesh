import { useMemo } from 'react';

// material-ui
import Button from '@mui/material/Button';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import Divider from '@mui/material/Divider';
import FormControl from '@mui/material/FormControl';
import Grid from '@mui/material/Grid';
import FormHelperText from '@mui/material/FormHelperText';
import InputLabel from '@mui/material/InputLabel';
import ListItemText from '@mui/material/ListItemText';
import MenuItem from '@mui/material/MenuItem';
import OutlinedInput from '@mui/material/OutlinedInput';
import Select, { SelectChangeEvent } from '@mui/material/Select';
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
import { insertCustomer, updateCustomer } from 'api/customer';

// assets
import { CloseOutlined } from '@ant-design/icons';

// types
import { SnackbarProps } from 'types/snackbar';
import { UserListType } from 'types/user';

interface StatusProps {
  value: number;
  label: string;
}

// constant
const getInitialValues = (customer: UserListType | null) => {
  const newCustomer = {
    role: 1,
    username: '',
    min_uniqueld: '',
    max_uniqueld: '',
    password: '',
    confirmPassword: '',
    status: 1
  };

  if (customer) {
    return merge({}, newCustomer, customer);
  }

  return newCustomer;
};

const allStatus: StatusProps[] = [
  { value: 1, label: 'Active' },
  { value: 2, label: 'Suspended' }
];

const allRoles: StatusProps[] = [
  { value: 1, label: 'Admin' },
  { value: 2, label: 'User' }
];

function mapFormValuesToCustomer(values: any, existingCustomer?: UserListType): UserListType {
  return {
    ...existingCustomer,
    ...values
  };
}

// ==============================|| Admin ADD / EDIT - FORM ||============================== //

export default function FormAdminAdd({ customer, closeModal }: { customer: UserListType | null; closeModal: () => void }) {
  const CustomerSchema = Yup.object().shape({
    role: Yup.string().required('Role is required'),
    username: Yup.string().max(255).required('Username is required'),
    min_uniqueld: Yup.string().max(255).required('Min Player Uniqueld is required'),
    max_uniqueld: Yup.string().max(255).required('Max Player Uniqueld is required'),
    password: Yup.string().required('Password is required').min(8, 'Password must be at least 8 characters'),
    confirmPassword: Yup.string()
      .required('Password is required')
      .oneOf([Yup.ref('password')], 'Passwords must match'),
    status: Yup.string().required('Status is required')
  });

  const initialValues = useMemo(() => getInitialValues(customer), [customer]);

  const formik = useFormik({
    initialValues,
    validationSchema: CustomerSchema,
    enableReinitialize: true,
    onSubmit: async (values, { setSubmitting }) => {
      try {
        const newCustomer = mapFormValuesToCustomer(values, customer || undefined);
        newCustomer.name = newCustomer.firstName + ' ' + newCustomer.lastName;

        if (customer) {
          const message = 'User ' + newCustomer.name + ' updated.';
          await updateCustomer(newCustomer.id!, newCustomer).then(() => {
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
          });
        } else {
          const message = 'New user ' + newCustomer.name + ' created.';
          await insertCustomer(newCustomer).then(() => {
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
          });
        }
      } catch (error) {
        console.error(error);
      }
    }
  });

  const { errors, touched, handleSubmit, isSubmitting, getFieldProps, setFieldValue } = formik;

  return (
    <>
      <FormikProvider value={formik}>
        <LocalizationProvider dateAdapter={AdapterDateFns}>
          <Form autoComplete="off" noValidate onSubmit={handleSubmit}>
            <Stack direction="row" alignItems="center" justifyContent="space-between">
              <DialogTitle sx={{ padding: '10px 20px' }}>{customer ? 'Edit User' : 'Add User'}</DialogTitle>
              <IconButton onClick={closeModal} color="error">
                <CloseOutlined />
              </IconButton>
            </Stack>
            <Divider />
            <DialogContent sx={{ p: 2 }}>
              <Grid container spacing={2}>
                <Grid size={{ xs: 12, md: 12 }}>
                  <Grid container spacing={2}>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <Stack sx={{ gap: 1 }}>
                        <InputLabel htmlFor="user-role">Role</InputLabel>
                        <FormControl fullWidth>
                          <Select
                            id="user-role"
                            displayEmpty
                            {...getFieldProps('role')}
                            required
                            onChange={(event: SelectChangeEvent<string>) => setFieldValue('role', event.target.value as string)}
                            input={<OutlinedInput id="branch-select-column-hiding" placeholder="Sort by" />}
                            renderValue={(selected) => {
                              if (!selected) {
                                return <Typography variant="subtitle1">Select Role</Typography>;
                              }
                              const selectedRole = allRoles.filter((item) => item.value === Number(selected));
                              return (
                                <Typography variant="subtitle2">
                                  {selectedRole.length > 0 ? selectedRole[0].label : 'Select Role'}
                                </Typography>
                              );
                            }}
                          >
                            {allRoles.map((column: StatusProps) => (
                              <MenuItem key={column.value} value={column.value}>
                                <ListItemText primary={column.label} />
                              </MenuItem>
                            ))}
                          </Select>
                        </FormControl>
                        {touched.role && errors.role && (
                          <FormHelperText error id="standard-weight-helper-text-email-login" sx={{ pl: 1.75 }}>
                            {errors.role}
                          </FormHelperText>
                        )}
                      </Stack>
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <Stack sx={{ gap: 1 }}>
                        <InputLabel htmlFor="username">Username</InputLabel>
                        <TextField
                          fullWidth
                          id="username"
                          placeholder="Enter User"
                          {...getFieldProps('username')}
                          required
                          error={Boolean(touched.username && errors.username)}
                          helperText={touched.username && errors.username}
                        />
                      </Stack>
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <Stack sx={{ gap: 1 }}>
                        <InputLabel htmlFor="min-player-uniqueld">Min Player Uniqueld</InputLabel>
                        <TextField
                          fullWidth
                          id="min-player-uniqueld"
                          placeholder="Min Player Uniqueld"
                          required
                          {...getFieldProps('min_uniqueld')}
                          error={Boolean(touched.min_uniqueld && errors.min_uniqueld)}
                          helperText={touched.min_uniqueld && errors.min_uniqueld}
                        />
                      </Stack>
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <Stack sx={{ gap: 1 }}>
                        <InputLabel htmlFor="max-player-uniqueld">Max Player Uniqueld</InputLabel>
                        <TextField
                          fullWidth
                          id="max-player-uniqueld"
                          placeholder="Max Player Uniqueld"
                          required
                          {...getFieldProps('max_uniqueld')}
                          error={Boolean(touched.max_uniqueld && errors.max_uniqueld)}
                          helperText={touched.max_uniqueld && errors.max_uniqueld}
                        />
                        <Typography sx={{ fontSize: '0.765rem' }}>[Note: -1 is unlimited]</Typography>
                      </Stack>
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <Stack sx={{ gap: 1 }}>
                        <InputLabel htmlFor="customer-password">Password</InputLabel>
                        <TextField
                          fullWidth
                          id="customer-password"
                          placeholder="Enter Password"
                          required
                          {...getFieldProps('password')}
                          error={Boolean(touched.password && errors.password)}
                          helperText={touched.password && errors.password}
                        />
                      </Stack>
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <Stack sx={{ gap: 1 }}>
                        <InputLabel htmlFor="customer-confirm-password">Confirm Password</InputLabel>
                        <TextField
                          fullWidth
                          id="customer-confirm-password"
                          placeholder="Enter Confirm Password"
                          {...getFieldProps('confirm-password')}
                          error={Boolean(touched.confirmPassword && errors.confirmPassword)}
                          helperText={touched.confirmPassword && errors.confirmPassword}
                        />
                      </Stack>
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <Stack sx={{ gap: 1 }}>
                        <InputLabel htmlFor="customer-status">Status</InputLabel>
                        <FormControl fullWidth>
                          <Select
                            id="column-hiding"
                            displayEmpty
                            {...getFieldProps('status')}
                            required
                            onChange={(event: SelectChangeEvent<string>) => setFieldValue('status', event.target.value as string)}
                            input={<OutlinedInput id="select-column-hiding" placeholder="Sort by" />}
                            renderValue={(selected) => {
                              if (!selected) {
                                return <Typography variant="subtitle1">Select Status</Typography>;
                              }
                              const selectedStatus = allStatus.filter((item) => item.value === Number(selected));
                              return (
                                <Typography variant="subtitle2">
                                  {selectedStatus.length > 0 ? selectedStatus[0].label : 'Active'}
                                </Typography>
                              );
                            }}
                          >
                            {allStatus.map((column: StatusProps) => (
                              <MenuItem key={column.value} value={column.value}>
                                <ListItemText primary={column.label} />
                              </MenuItem>
                            ))}
                          </Select>
                        </FormControl>
                        {touched.status && errors.status && (
                          <FormHelperText error id="standard-weight-helper-text-email-login" sx={{ pl: 1.75 }}>
                            {errors.status}
                          </FormHelperText>
                        )}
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
                      {customer ? 'Edit' : 'Add'}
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
