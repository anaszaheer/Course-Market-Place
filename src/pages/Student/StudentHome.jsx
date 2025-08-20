import { Box, Button, Card, Chip, Typography } from '@mui/material'
import axios from 'axios';
import { jwtDecode } from "jwt-decode";
import { useEffect, useState } from 'react';

const StudentHome = () => {

  // token
  const token = localStorage.getItem('token');;
  const decoded = jwtDecode(token);

  // states
  const [courses, setCourses] = useState([])
  const [coursesCompleted, setCoursesCompleted] = useState([])
  const [averageRating, setAverageRating] = useState([])

  // pagination
  const [page, setPage] = useState(1)
  const itemsPerPage = 4
  const totalPages = Math.ceil(courses.length / itemsPerPage)
  const startIndex = (page - 1) * itemsPerPage
  const currentCourses = courses.slice(startIndex, startIndex + itemsPerPage)

  // coursesEnrolled
  useEffect(() => {
    axios.get('http://localhost:3001/api/student/coursesEnrolled', {
      headers: {
        'Authorization': token
      }
    })
      .then(res => {
        setCourses(res.data.coursesEnrolled)
      })
      .catch(err => {
        console.log(err)
      })
  }, [token])

  // coursesCompleted
  useEffect(() => {
    axios.get('http://localhost:3001/api/student/coursesCompleted', {
      headers: {
        'Authorization': token
      }
    })
      .then(res => {
        setCoursesCompleted(res.data.coursesCompleted.length)
      })
      .catch(err => {
        console.log(err);
      })
  }, [token])

  // averageRating
  useEffect(() => {
    axios.get('http://localhost:3001/api/student/averageRating', {
      headers: {
        'Authorization': token
      }
    })
      .then(res => {
        setAverageRating(res.data.averageRating)
      })
      .catch(err => {
        console.log(err);
      })
  }, [token])

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        gap: 6,
      }}
    >
      {/* greetings */}
      <Box>
        <Typography
          sx={{
            fontSize: { xs: '20px', sm: '26px' },
            fontWeight: 'bold',
            color: '#355E3B',
            textTransform: 'capitalize'
          }}
        >
          Welcome back, {decoded.fullName}
        </Typography>

        <Chip label={decoded.role} variant='filled'
          sx={{
            textTransform: 'capitalize',
            backgroundColor: '#355E3B',
            color: 'white',
            fontSize: '14px',
            borderRadius: 1,
            mt: 1
          }}
        />
      </Box>

      {/* courses enrolled */}
      <Box sx={{ flexGrow: 1 }}>
        <Typography
          sx={{
            fontSize: { xs: '20px', sm: '26px' },
            fontWeight: 'bold',
            color: '#355E3B',
            textTransform: 'capitalize',
            mb: 3
          }}
        >
          Courses Enrolled
        </Typography>
        {
          currentCourses.length !== 0 ? (
            <>
              <Box
                sx={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: 2,
                  justifyContent: 'flex-start',
                }}
              >
                {currentCourses.map((course, index) => (
                  <Box
                    key={index}
                    sx={{
                      flex: {
                        xs: '1 1 100%',
                        sm: '1 1 calc(50% - 16px)',
                        md: '1 1 calc(33.33% - 16px)',
                      },
                      maxWidth: '100%',
                    }}
                  >
                    <Card
                      sx={{
                        backgroundColor: '#355E3B',
                        color: 'white',
                        height: '250px',
                        borderRadius: '12px',
                      }}
                    />
                    <Typography sx={{ textAlign: 'center' }}>
                      {course.title}
                    </Typography>
                  </Box>
                ))}
              </Box>

              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  gap: 2,
                  mt: 2,
                }}
              >
                <Button
                  variant="contained"
                  size="small"
                  sx={{ textTransform: 'capitalize' }}
                  disabled={page === 1}
                  onClick={() => setPage((prev) => prev - 1)}
                >
                  Previous
                </Button>

                <Typography sx={{ textAlign: 'center' }}>
                  Page {page} of {totalPages}
                </Typography>

                <Button
                  variant="contained"
                  size="small"
                  sx={{ textTransform: 'capitalize' }}
                  disabled={page === totalPages}
                  onClick={() => setPage((prev) => prev + 1)}
                >
                  Next
                </Button>
              </Box>
            </>
          ) : (
            <Typography variant='h6'>No courses enrolled yet</Typography>
          )
        }

      </Box>

      {/* Statistics */}
      <Box>
        <Typography
          sx={{
            fontSize: { xs: '20px', sm: '26px' },
            fontWeight: 'bold',
            color: '#355E3B',
            textTransform: 'capitalize',
            mb: 3
          }}
        >
          Statistics
        </Typography>

        <Box
          sx={{
            display: 'flex',
            flexDirection: 'row',
            flexWrap: 'wrap',
            gap: 2,
            justifyContent: 'space-between',
          }}
        >
          <Card
            sx={{
              backgroundColor: '#355E3B',
              color: 'white',
              borderRadius: '12px',
              width: '48%',
              padding: '30px 0'
            }}
          >
            <Typography variant='h5' sx={{ textAlign: 'center' }}>Courses Completed</Typography>
            <Typography variant='h2' sx={{ textAlign: 'center' }}>{coursesCompleted}</Typography>
          </Card>

          <Card
            sx={{
              backgroundColor: '#355E3B',
              color: 'white',
              borderRadius: '12px',
              width: '48%',
              padding: '30px 0'
            }}
          >
            <Typography variant='h5' sx={{ textAlign: 'center' }}>Average Rating</Typography>
            <Typography variant='h2' sx={{ textAlign: 'center' }}>{averageRating}</Typography>
          </Card>

        </Box>
      </Box>

    </Box>
  )
}

export default StudentHome