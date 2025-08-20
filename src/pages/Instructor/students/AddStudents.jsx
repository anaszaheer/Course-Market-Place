import { Box, Button, TextField, Typography } from '@mui/material'
import React from 'react'

const AddStudents = () => {
  return (
    <Box>

      <Typography
        sx={{
          fontSize: '26px',
          fontWeight: 'bold',
          color: '#355E3B',
          mb: 6
        }}
      >
        Add Student
      </Typography>

      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          gap: 4
        }}
      >

        <Box
          sx={{
            display: 'flex',
            flexDirection: "column",
            gap: 2
          }}
        >
          <Typography textTransform='capitalize'>student fullName: </Typography>
          <TextField label="add student's full name" />
        </Box>

        <Box
          sx={{
            display: 'flex',
            flexDirection: "column",
            gap: 2
          }}
        >
          <Typography textTransform='capitalize'>password</Typography>
          <TextField label="add password for student" />
        </Box>
        
        <Box
          sx={{
            display: 'flex',
            flexDirection: "column",
            gap: 2
          }}
        >
          <Typography textTransform='capitalize'>confirm password: </Typography>
          <TextField label='confirm password' />
        </Box>

        <Button
          variant='contained'
        >
          Submit
        </Button>

      </Box>

    </Box>
  )
}

export default AddStudents