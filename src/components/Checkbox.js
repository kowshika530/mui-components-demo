import * as React from 'react';
import FormGroup from '@mui/material/FormGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';

export default function CheckboxLabels() {
  return (
    <FormGroup>
      <FormControlLabel control={<Checkbox defaultChecked />} label="Mern satck" />
      <FormControlLabel required control={<Checkbox />} label="Mean" />
      <FormControlLabel disabled control={<Checkbox />} label="Stack" />
    </FormGroup>
  );
}
