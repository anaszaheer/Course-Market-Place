import { Box, Button, TextField, Typography } from '@mui/material'
import React from 'react'

const UpdateStudents = () => {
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
        Update a Student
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
          <Typography textTransform='capitalize'>student ID: </Typography>
          <TextField label='add student ID' />
        </Box>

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
          <Typography textTransform='capitalize'>new password: </Typography>
          <TextField label='add new password' />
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

export default UpdateStudents