import { Button, Stack } from '@mui/material'
import React from 'react'
function Demo() {
  return (
    <div>
      {/* Sample buttons */}
      <h1>Material UI components</h1>
      <Button variant='text'>Submit</Button>
      <Button variant='contained'>Submit</Button>
      <Button variant='outlined'>Submit</Button>

      {/* Disabled button */}
      <Button variant='contained' disabled>
        Submit
      </Button>

      {/* Link button */}
      <Button variant='contained' href="#contact_us">
        Contact
      </Button>

      {/* Button with alert */}
      <Button
        variant='outlined'
        onClick={() => { alert('Welcome user'); }}
      >
       Submit
      </Button>
      <br />
      <hr />
      {/* button colors */}
       <Button variant='outlined' color='primary'>Submit</Button>
        <Button variant='outlined' color='secondary'>Submit</Button>
         <Button variant='outlined' color='error'>Submit</Button>
          <Button variant='outlined' color="warning">Submit</Button>
           <Button variant='text' color="info">Submit</Button>
           <br />
           <hr />
           {/* button sizes */}
           <Button variant='contained' color='success' size='small'>Submit</Button>
        <Button variant='contained' color='success' size='medium'>Submit</Button>
         <Button variant='contained' color='success' size='large'>Submit</Button>
         <Stack direction="row">
              <Button variant='contained' color='success' size='small'>Submit</Button>
               <Button variant='contained' color='success' size='medium'>Submit</Button>
              <Button variant='contained' color='success' size='large'>Submit</Button>
         </Stack>
         <br />
         <hr />
          <Stack direction="column">
              <Button variant='contained' color='success' size='small'>Submit</Button>
                <br />
         <hr />
               <Button variant='contained' color='success' size='medium'>Submit</Button>
                 <br />
         <hr />
              <Button variant='contained' color='success' size='large'>Submit</Button>
                <br />
         <hr />
            
         </Stack>
    </div>
  )
}

export default Demo
