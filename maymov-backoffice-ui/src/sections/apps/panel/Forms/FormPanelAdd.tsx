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
import { CloseOutlined } from '@ant-design/icons';

// types
import { SnackbarProps } from 'types/snackbar';
import { BankListType } from 'types/bank';

interface TypeProps {
  value: number;
  label: string;
}

// constant
const getInitialValues = (panel: BankListType | null) => {
  const newPanel = {
    panelName: '',
    panelUrl: '',
    panelBanner: '',
    displayOrder: '',
    status: 1
  };

  if (panel) {
    return merge({}, newPanel, panel);
  }

  return newPanel;
};

const allStatus: TypeProps[] = [
  { value: 1, label: 'Active' },
  { value: 2, label: 'Suspended' }
];

function mapFormValuesToPanel(values: any, existingPanels?: BankListType): BankListType {
  return {
    ...existingPanels,
    ...values
  };
}

// ==============================|| PANEl ADD / EDIT - FORM ||============================== //

export default function FormPanelAdd({ panel, closeModal }: { panel: BankListType | null; closeModal: () => void }) {
  const [selectedImage, setSelectedImage] = useState<File | undefined>(undefined);

  useEffect(() => {
    if (selectedImage) {
      // Uploading thr image to bank QR
    }
  }, [selectedImage]);

  const PanelSchema = Yup.object().shape({
    panelName: Yup.string().max(255).required('Panel Name is required'),
    panelUrl: Yup.string(),
    panelBanner: Yup.string(),
    displayOrder: Yup.number().required('Display Order is required'),
    status: Yup.string().required('Status required')
  });

  const initialValues = useMemo(() => getInitialValues(panel), [panel]);

  const formik = useFormik({
    initialValues,
    validationSchema: PanelSchema,
    enableReinitialize: true,
    onSubmit: async (values, { setSubmitting }) => {
      try {
        const newPanel = mapFormValuesToPanel(values, panel || undefined);

        if (panel) {
          const message = 'Panel ' + newPanel.name + ' updated.';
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
          const message = 'New Panel ' + newPanel.name + ' created.';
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
              <DialogTitle sx={{ padding: '10px 20px' }}>{panel ? 'Edit Panel' : 'Create Panel'}</DialogTitle>
              <IconButton onClick={closeModal} color="error">
                <CloseOutlined />
              </IconButton>
            </Stack>
            <Divider />
            <DialogContent sx={{ p: 2 }}>
              <Grid container spacing={2}>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <Stack sx={{ gap: 1 }}>
                    <InputLabel htmlFor="panel-name">Panel Name</InputLabel>
                    <TextField
                      fullWidth
                      id="panel-name"
                      placeholder="Enter Panel Name"
                      required
                      {...getFieldProps('panelName')}
                      error={Boolean(touched.panelName && errors.panelName)}
                      helperText={touched.panelName && errors.panelName}
                    />
                  </Stack>
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <Stack sx={{ gap: 1 }}>
                    <InputLabel htmlFor="panel-url">Panel Url</InputLabel>
                    <TextField
                      fullWidth
                      id="panel-url"
                      placeholder="Enter Url"
                      {...getFieldProps('panelUrl')}
                      error={Boolean(touched.panelUrl && errors.panelUrl)}
                      helperText={touched.panelUrl && errors.panelUrl}
                    />
                  </Stack>
                </Grid>
                <Grid size={{ xs: 12, md: 6 }}>
                  <Stack sx={{ gap: 1 }}>
                    <InputLabel htmlFor="panel-banner">Panel Banner</InputLabel>
                    <TextField
                      type="file"
                      id="panel-banner"
                      placeholder="Outlined"
                      variant="outlined"
                      onChange={(e: ChangeEvent<HTMLInputElement>) => setSelectedImage(e.target.files?.[0])}
                    />
                  </Stack>
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <Stack sx={{ gap: 1 }}>
                    <InputLabel htmlFor="display-order">Display Order</InputLabel>
                    <TextField
                      fullWidth
                      id="display-order"
                      placeholder="Enter Display Order"
                      required
                      {...getFieldProps('displayOrder')}
                      error={Boolean(touched.displayOrder && errors.displayOrder)}
                      helperText={touched.displayOrder && errors.displayOrder}
                    />
                  </Stack>
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <Stack sx={{ gap: 1 }}>
                    <InputLabel htmlFor="status">Status</InputLabel>
                    <FormControl fullWidth>
                      <Select
                        id="status"
                        displayEmpty
                        {...getFieldProps('status')}
                        required
                        onChange={(event: SelectChangeEvent<string>) => setFieldValue('status', event.target.value as string)}
                        input={<OutlinedInput id="type-select-column-hiding" placeholder="Sort by" />}
                        renderValue={(selected) => {
                          if (!selected) {
                            return <Typography variant="subtitle1">status</Typography>;
                          }
                          const selectedStatus = allStatus.filter((item) => item.value === Number(selected));
                          return <Typography variant="subtitle2">{selectedStatus.length > 0 ? selectedStatus[0].label : 'UPI'}</Typography>;
                        }}
                      >
                        {allStatus.map((column: TypeProps) => (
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
                      {panel ? 'Edit' : 'Create'}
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
