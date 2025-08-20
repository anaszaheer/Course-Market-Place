import { Box, Button, TextField, Typography } from '@mui/material'
import React from 'react'

const UpdateCourse = () => {
  return (
    <Box>

      {/* title */}
      <Typography
        sx={{
          fontSize: '26px',
          fontWeight: 'bold',
          color: '#355E3B',
          mb: 6
        }}
      >
        Update a Course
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
          <Typography textTransform='capitalize'>add course ID: </Typography>
          <TextField label='course ID' />
        </Box>

        <Box
          sx={{
            display: 'flex',
            flexDirection: "column",
            gap: 2
          }}
        >
          <Typography textTransform='capitalize'>course title: </Typography>
          <TextField label='add course title' />
        </Box>

        <Box
          sx={{
            display: 'flex',
            flexDirection: "column",
            gap: 2
          }}
        >
          <Typography textTransform='capitalize'>add course description: </Typography>
          <TextField multiline rows={4} label='course description' />
        </Box>

        <Box
          sx={{
            display: 'flex',
            flexDirection: "column",
            gap: 2
          }}
        >
          <Typography textTransform='capitalize'>add course price: </Typography>
          <TextField label='course price' />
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

export default UpdateCourse