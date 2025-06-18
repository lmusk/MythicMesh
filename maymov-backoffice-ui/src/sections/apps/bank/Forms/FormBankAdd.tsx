import { ChangeEvent, useEffect, useMemo, useState } from 'react';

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
import { FormLabel } from '@mui/material';
import { alpha, Box } from '@mui/system';

import { LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';

// third-party
import { merge } from 'lodash-es';
import * as Yup from 'yup';
import { useFormik, Form, FormikProvider } from 'formik';

// project imports
import IconButton from 'components/@extended/IconButton';

// api
import { openSnackbar } from 'api/snackbar';

// assets
import { CameraOutlined, CloseOutlined } from '@ant-design/icons';

// types
import { SnackbarProps } from 'types/snackbar';
import { BankListType } from 'types/bank';

interface TypeProps {
  value: number;
  label: string;
}

// constant
const getInitialValues = (bank: BankListType | null) => {
  const newBank = {
    account_type: 1,
    accountName: '',
    minAmount: '',
    maxAmount: '',
    upi: '',
    accountNumber: ''
  };

  if (bank) {
    return merge({}, newBank, bank);
  }

  return newBank;
};

const allAccountType: TypeProps[] = [
  { value: 1, label: 'UPI' },
  { value: 2, label: 'Bank Account' },
  { value: 3, label: 'Crypto(TRC20)' }
];

function mapFormValuesToCustomer(values: any, existingBanks?: BankListType): BankListType {
  return {
    ...existingBanks,
    ...values
  };
}

// ==============================|| BANK ADD / EDIT - FORM ||============================== //

export default function FormBankAdd({ bank, closeModal }: { bank: BankListType | null; closeModal: () => void }) {
  const [selectedImage, setSelectedImage] = useState<File | undefined>(undefined);

  useEffect(() => {
    if (selectedImage) {
      // Uploading thr image to bank QR
    }
  }, [selectedImage]);

  const CustomerSchema = Yup.object().shape({
    account_type: Yup.string().required('Account Type is required'),
    accountName: Yup.string().max(255).required('Account Name is required'),
    minAmount: Yup.number(),
    maxAmount: Yup.number(),
    upi: Yup.string().max(255).required('UPI is required'),
    accountNumber: Yup.number().required('Account Number is required')
  });

  const initialValues = useMemo(() => getInitialValues(bank), [bank]);

  const formik = useFormik({
    initialValues,
    validationSchema: CustomerSchema,
    enableReinitialize: true,
    onSubmit: async (values, { setSubmitting }) => {
      try {
        const newBank = mapFormValuesToCustomer(values, bank || undefined);

        if (bank) {
          const message = 'Bank ' + newBank.accountName + ' updated.';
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
        } else {
          const message = 'New Bank ' + newBank.accountName + ' created.';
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
              <DialogTitle sx={{ padding: '10px 20px' }}>{bank ? 'Edit Payment Account' : 'Create Payment Account'}</DialogTitle>
              <IconButton onClick={closeModal} color="error">
                <CloseOutlined />
              </IconButton>
            </Stack>
            <Divider />
            <DialogContent sx={{ p: 2 }}>
              <Grid container spacing={2}>
                <Grid size={{ xs: 12, md: 12 }}>
                  <Grid container spacing={2}>
                    <Grid size={{ xs: 12, md: 8 }} spacing={2} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                      <Stack sx={{ gap: 1 }}>
                        <InputLabel htmlFor="customer-account-type">Account Type</InputLabel>
                        <FormControl fullWidth>
                          <Select
                            id="customer-account-type"
                            displayEmpty
                            {...getFieldProps('account_type')}
                            required
                            onChange={(event: SelectChangeEvent<string>) => setFieldValue('account_type', event.target.value as string)}
                            input={<OutlinedInput id="type-select-column-hiding" placeholder="Sort by" />}
                            renderValue={(selected) => {
                              if (!selected) {
                                return <Typography variant="subtitle1">Account Type</Typography>;
                              }
                              const selectedType = allAccountType.filter((item) => item.value === Number(selected));
                              return <Typography variant="subtitle2">{selectedType.length > 0 ? selectedType[0].label : 'UPI'}</Typography>;
                            }}
                          >
                            {allAccountType.map((column: TypeProps) => (
                              <MenuItem key={column.value} value={column.value}>
                                <ListItemText primary={column.label} />
                              </MenuItem>
                            ))}
                          </Select>
                        </FormControl>
                        {touched.account_type && errors.account_type && (
                          <FormHelperText error id="standard-weight-helper-text-email-login" sx={{ pl: 1.75 }}>
                            {errors.account_type}
                          </FormHelperText>
                        )}
                      </Stack>
                      <Stack sx={{ gap: 1 }}>
                        <InputLabel htmlFor="account-name">Account Name</InputLabel>
                        <TextField
                          fullWidth
                          id="account-name"
                          placeholder="Enter Account Name"
                          required
                          {...getFieldProps('accountName')}
                          error={Boolean(touched.accountName && errors.accountName)}
                          helperText={touched.accountName && errors.accountName}
                        />
                      </Stack>
                      <Stack sx={{ gap: 1 }}>
                        <InputLabel htmlFor="min-amount">Min Amount</InputLabel>
                        <TextField
                          fullWidth
                          id="min-amount"
                          placeholder="Enter Min Amount"
                          {...getFieldProps('minAmount')}
                          error={Boolean(touched.minAmount && errors.minAmount)}
                          helperText={touched.minAmount && errors.minAmount}
                        />
                      </Stack>
                      <Stack sx={{ gap: 1 }}>
                        <InputLabel htmlFor="max-amount">Max Amount</InputLabel>
                        <TextField
                          fullWidth
                          id="max-amount"
                          placeholder="Enter Max Amount"
                          required
                          {...getFieldProps('maxAmount')}
                          error={Boolean(touched.maxAmount && errors.maxAmount)}
                          helperText={touched.maxAmount && errors.maxAmount}
                        />
                      </Stack>
                      <Stack sx={{ gap: 1 }}>
                        <InputLabel htmlFor="bank-upi">UPI</InputLabel>
                        <TextField
                          fullWidth
                          id="bank-upi"
                          placeholder="Enter UPI"
                          {...getFieldProps('upi')}
                          error={Boolean(touched.upi && errors.upi)}
                          helperText={touched.upi && errors.upi}
                        />
                      </Stack>
                      <Stack sx={{ gap: 1 }}>
                        <InputLabel htmlFor="account-number">Account Number</InputLabel>
                        <TextField
                          fullWidth
                          id="account-number"
                          placeholder="Enter Account Number"
                          required
                          {...getFieldProps('accountNumber')}
                          error={Boolean(touched.accountNumber && errors.accountNumber)}
                          helperText={touched.accountNumber && errors.accountNumber}
                        />
                      </Stack>
                    </Grid>
                    <Grid size={{ xs: 12, md: 4 }}>
                      <Stack direction="row" sx={{ mt: 3 }}>
                        <FormLabel
                          htmlFor="upload-qr"
                          sx={{
                            position: 'relative',
                            display: 'inline-flex',
                            border: '1px dashed',
                            borderRadius: '8px',
                            overflow: 'hidden',
                            '&:hover .MuiBox-root': { opacity: 1 },
                            cursor: 'pointer'
                          }}
                        >
                          <Box
                            component="img"
                            width="150px"
                            height="150px"
                            src="/assets/images/bank/file-upload.png"
                            alt="upload image"
                            sx={{ width: 150, height: 150 }}
                          />
                          <Box
                            sx={(theme) => ({
                              position: 'absolute',
                              top: 0,
                              left: 0,
                              bgcolor: alpha(theme.palette.secondary.dark, 0.75),
                              width: '100%',
                              height: '100%',
                              opacity: 0,
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              color: 'secondary.lighter'
                            })}
                          >
                            <Stack sx={{ gap: 0.25, alignItems: 'center', p: '10px' }}>
                              <CameraOutlined style={{ fontSize: '1.5rem' }} />
                              <Typography sx={{ fontSize: '12px' }}>Upload QR Code, size: 500KB Allowed *.PNG</Typography>
                            </Stack>
                          </Box>
                        </FormLabel>
                        <TextField
                          type="file"
                          id="upload-qr"
                          placeholder="Outlined"
                          variant="outlined"
                          sx={{ display: 'none' }}
                          onChange={(e: ChangeEvent<HTMLInputElement>) => setSelectedImage(e.target.files?.[0])}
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
                      {bank ? 'Edit Account' : 'Create Account'}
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
