import { Box, Button, Card, Typography } from '@mui/material'
import axios from 'axios';
import React, { useEffect, useState } from 'react'

const BrowseCourses = () => {

  // token
  const token = localStorage.getItem('token')

  // states
  const [BrowseCourses, setBrowseCourses] = useState([])

  useEffect(() => {
    axios.get('http://localhost:3001/api/student/getAllCourses', {
      headers: {
        'Authorization': token
      }
    })
      .then(res => {
        console.log(res.data.allCourses);
        setBrowseCourses(res.data.allCourses);

      })
      .catch(err => {
        console.log(err);
      })
  }, [])

  // pagination
  const [page, setPage] = useState(1)
  const itemsPerPage = 3
  const totalPages = Math.ceil(BrowseCourses.length / itemsPerPage)
  const startIndex = (page - 1) * itemsPerPage
  const currentCourses = BrowseCourses.slice(startIndex, startIndex + itemsPerPage)

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        gap: 6,
      }}
    >
      {/* title */}
      <Box>
        <Typography
          sx={{
            fontSize: { xs: '20px', sm: '26px' },
            fontWeight: 'bold',
            color: '#355E3B',
            textTransform: 'capitalize'
          }}
        >
          Browse Courses
        </Typography>
      </Box>

      {/* card */}
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          gap: 2
        }}
      >

        {
          currentCourses.map((course, index) => (
            <Card
              key={index}
              sx={{
                backgroundColor: '#355E3B',
                minHeight: '250px',
                color: 'white',
                display: 'flex',
                flexDirection: 'row',
                height: '25vh',
                boxShadow: '0 4px 20px rgba(0,0,0,0.5)',
                borderRadius: 2,
              }}>

              <Box
                sx={{
                  width: '22%',
                  minWidth: '200px'
                }}
              >
              </Box>

              <Box
                sx={{
                  width: '78%',
                  minWidth: '400px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  gap: 2,
                  padding: '12px 20px'
                }}
              >
                <Box
                  sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 1,
                    maxHeight: '120px',
                  }}
                >
                  <Typography sx={{ textTransform: 'capitalize' }}><b>Course Title:</b> {course.title}</Typography>
                  <Typography sx={{ textTransform: 'capitalize' }}><b>Instructor Name:</b> {course.User.instructorName}</Typography>
                  <Typography
                    sx={{
                      maxWidth: '750px',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    <b>Description:</b> {course.description? course.description : 'no description added' }
                  </Typography>
                </Box>

                <Box
                  sx={{
                    display: 'flex',
                    flexDirection: 'row',
                    justifyContent: 'flex-end'
                  }}
                >
                  <Typography sx={{ width: 'fit-content' }}>go to course</Typography>
                </Box>

              </Box>
            </Card>
          ))
        }
        {/* Pagination buttons */}
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 2, mt: 2 }}>
          <Button
            variant='contained'
            size='small'
            sx={{ textTransform: 'capitalize' }}
            disabled={page === 1}
            onClick={() => setPage((prev) => prev - 1)}
          >
            previous
          </Button>
          <Typography sx={{ textAlign: 'center' }}>Page {page} of {totalPages}</Typography>
          <Button
            variant='contained'
            size='small'
            sx={{ textTransform: 'capitalize' }}
            disabled={page === totalPages}
            onClick={() => setPage((prev) => prev + 1)}
          >
            Next
          </Button>

        </Box>
      </Box>

    </Box>
  )
}

export default BrowseCourses