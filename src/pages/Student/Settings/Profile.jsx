import { Box, Button, TextField, Typography } from '@mui/material'
import React from 'react'

const Profile = () => {

  const user = {
    fullName: 'anas',
    email: 'anaszteen@gmail.com',
    password: 'hello123',
    role: 'student',
    image: null
  }

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        gap: 6
      }}
    >
      {/* title */}
      <Box>
        <Typography
          sx={{
            fontSize: { xs: '20px', sm: '26px' },
            fontWeight: 'bold',
            color: '#355E3B',
            textTransform: 'capitalize',
          }}
        >
          User Profile
        </Typography>
      </Box>

      {/* page content */}
      <Box
        sx={{
          padding: 5,
          borderRadius: 2,
          boxShadow: '0 4px 20px rgba(0,0,0,0.5)',
          display: 'flex',
          flexDirection: 'column',
          gap: 3
        }}
      >

        {/* heading and image */}
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}
        >
          <Typography
            sx={{
              fontSize: { xs: '20px', sm: '26px' },
              fontWeight: 'bold',
              color: '#355E3B',
              textTransform: 'capitalize'
            }}
          >
            View or Update Settings
          </Typography>

        </Box>

        {/* student name */}
        <Box sx={{ display: 'flex', flexDirection: 'column' }}>
          <Typography
            sx={{
              fontSize: { xs: '15px', sm: '18px' },
              fontWeight: 'bold',
              color: '#355E3B',
              textTransform: 'capitalize'
            }}
          >
            Student Name
          </Typography>

          <TextField
            placeholder='add full name'
            value={user.fullName}
          />
        </Box>

        {/* student email */}
        <Box sx={{ display: 'flex', flexDirection: 'column' }}>
          <Typography
            sx={{
              fontSize: { xs: '15px', sm: '18px' },
              fontWeight: 'bold',
              color: '#355E3B',
              textTransform: 'capitalize'
            }}
          >
            Email
          </Typography>

          <TextField
            placeholder='add email'
            value={user.email}
          />
        </Box>

        {/* picture */}
        <Box>
          <Typography
            sx={{
              fontSize: { xs: '15px', sm: '18px' },
              fontWeight: 'bold',
              color: '#355E3B',
              textTransform: 'capitalize'
            }}
          >
            Picture
          </Typography>

          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1 }}>
            <img style={{ width: '100%', maxWidth: '120px', height: 'auto' }} src='/images/profileImage.svg' />
            <Typography
              sx={{
                fontSize: { xs: '12px', sm: '16px' },
                fontWeight: 'bold',
                color: '#355E3B',
                textTransform: 'capitalize'
              }}
            >
              Choose New Image
            </Typography>
          </Box>
        </Box>

        {/* role */}
        <Box sx={{ display: 'flex', flexDirection: 'column' }}>
          <Typography
            sx={{
              fontSize: { xs: '15px', sm: '18px' },
              fontWeight: 'bold',
              color: '#355E3B',
              textTransform: 'capitalize'
            }}
          >
            Role
          </Typography>

          <TextField
            placeholder='add password'
            disabled={true}
            value={user.role}
          />
        </Box>

        {/* password */}
        <Box sx={{ display: 'flex', flexDirection: 'column' }}>
          <Typography
            sx={{
              fontSize: { xs: '15px', sm: '18px' },
              fontWeight: 'bold',
              color: '#355E3B',
              textTransform: 'capitalize'
            }}
          >
            Password
          </Typography>

          <TextField
            placeholder='add password'
            type='password'
            value={user.password}
          />
        </Box>

        {/* confirm password */}
        <Box sx={{ display: 'flex', flexDirection: 'column' }}>
          <Typography
            sx={{
              fontSize: { xs: '15px', sm: '18px' },
              fontWeight: 'bold',
              color: '#355E3B',
              textTransform: 'capitalize'
            }}
          >
            Confirm Password
          </Typography>

          <TextField
            placeholder='add password'
            type='password'
            value={user.password}
          />
        </Box>



        {/* update button */}
        <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
          <Button variant='contained'>Update</Button>
        </Box>



      </Box>

    </Box>
  )
}

export default Profile