import * as React from 'react';
import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';
import countries from './Country';
export default function ComboBox() 
{
  return (
    <Autocomplete
      disablePortal
      options={countries}
      sx={{ width: 300 }}
      getOptionLabel={(option) => option.label} 
      renderInput={(params) => <TextField {...params} label="Country" />}
    />
  );
}
