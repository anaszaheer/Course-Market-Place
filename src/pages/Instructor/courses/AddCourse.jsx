import React from 'react'
import { Box, Button, TextField, Typography } from '@mui/material'

const AddCourse = () => {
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
        Add a Course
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
          <Typography textTransform='capitalize'>add course title: </Typography>
          <TextField label='course title' />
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

export default AddCourse