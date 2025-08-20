import { Box, Button, Card, Typography } from '@mui/material'
import { useEffect, useState } from 'react';
import { jwtDecode } from 'jwt-decode';
import axios from 'axios';

const MyCourses = () => {

  // token
  const token = localStorage.getItem('token')

  // states
  const [coursesEnrolled, setCoursesEnrolled] = useState([])

  // coursesEnrolled
  useEffect(() => {
    axios.get('http://localhost:3001/api/student/coursesEnrolled', {
      headers: {
        'Authorization': token
      }
    })
      .then(res => {
        setCoursesEnrolled(res.data.coursesEnrolled)
      })
      .catch(err => {
        console.log(err)
      })
  }, [token])

  // pagination
  const [page, setPage] = useState(1)
  const itemsPerPage = 3
  const totalPages = Math.ceil(coursesEnrolled.length / itemsPerPage)
  const startIndex = (page - 1) * itemsPerPage
  const currentCourses = coursesEnrolled.slice(startIndex, startIndex + itemsPerPage)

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
          Courses Enrolled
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
                    gap: 1
                  }}
                >
                  <Typography sx={{textTransform: 'capitalize'}}>Course Name: {course.title}</Typography>
                  <Typography sx={{textTransform: 'capitalize'}}>Instructor Name: {course.User.instructorName}</Typography>
                  <Typography>Enrollment Date: {new Date(course.Enrollments[0]?.createdAt).toLocaleDateString()}</Typography>
                  <Typography>Status: {(course.Enrollments[0]?.completed === true) ? 'Completed' : 'In-progress'}</Typography>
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

export default MyCourses