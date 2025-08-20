import { Box, Card, Rating, Typography } from '@mui/material'
import CourseReviews from '../../../components/CourseReviews'

const MyReviews = () => {

  const reviews = [
    { courseName: 'course 1', author: 'anas', studentName: 'anas', studentImage: '/images/profileImage.svg', studentReview: '/reviews/profileImage.svg', studentRating: 2, date: '1-1-1' },
    { courseName: 'course 2', author: 'anas', studentName: 'anas', studentImage: '/images/profileImage.svg', studentReview: '/reviews/profileImage.svg', studentRating: 2, date: '1-1-1' },
    { courseName: 'course 3', author: 'anas', studentName: 'anas', studentImage: '/images/profileImage.svg', studentReview: '/reviews/profileImage.svg', studentRating: 2, date: '1-1-1' },
    { courseName: 'course 4', author: 'anas', studentName: 'anas', studentImage: '/images/profileImage.svg', studentReview: '/reviews/profileImage.svg', studentRating: 2, date: '1-1-1' },
    { courseName: 'course 4', author: 'anas', studentName: 'anas', studentImage: '/images/profileImage.svg', studentReview: '/images/learn.svg', studentRating: 2, date: '1-1-1' },
  ]

  const courses = [
    { name: 'course 1', image: '/images/learn.svg' },
    { name: 'course 2', image: '/images/learn.svg' },
    { name: 'course 3', image: '/images/learn.svg' },
    { name: 'course 4', image: '/images/learn.svg' },
    { name: 'course 5', image: '/images/learn.svg' },
  ]
  console.log(reviews.length - 1);

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        gap: 6
      }}
    >
      {/* heading */}
      <Typography
        sx={{
          fontSize: { xs: '20px', sm: '26px' },
          fontWeight: 'bold',
          color: '#355E3B',
          textTransform: 'capitalize',
        }}
      >
        Reviews
      </Typography>

      {/* your reviews */}
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <Typography
          sx={{
            fontSize: { xs: '20px', sm: '26px' },
            fontWeight: 'bold',
            color: '#355E3B',
            textTransform: 'capitalize',
          }}
        >
          Your Reviews
        </Typography>
        <Card sx={{ p: 4, borderRadius: 2, boxShadow: 'rgba(0, 0, 0, 0.24) 0px 3px 8px;' }}>
          {
            reviews.map((review, index) => (
              <Box
                key={index}
                sx={{
                  borderBottom: (index === reviews.length - 1) ? 'none' : '1px solid #ddd',
                  pb: 1,
                  mb: 1
                }}
              >
                <Typography
                  sx={{
                    textTransform: 'capitalize',
                    fontSize: { sm: '12px', md: '14px' },
                    fontWeight: 'bold'
                  }}>
                  {review.courseName}
                </Typography>
                <Typography
                  sx={{
                    textTransform: 'capitalize',
                    fontSize: { sm: '12px', md: '14px' },
                  }}>
                  Author Name: {review.author}
                </Typography>
                <Box
                  sx={{
                    display: 'flex',
                    flexDirection: { xs: 'column', sm: 'row' },
                    justifyContent: 'space-between',
                    pt: 1,
                    px: 4,
                  }}
                >
                  <Box>
                    <Box
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 1,
                        mb: 0.5
                      }}
                    >
                      <img style={{ width: '22px' }} src={review.studentImage} />
                      <Typography sx={{
                        textTransform: 'capitalize',
                        fontWeight: 'bold',
                        fontSize: { sm: '12px', md: '14px' },
                      }}>
                        {review.studentName}
                      </Typography>
                    </Box>
                    <Typography
                      sx={{
                        fontSize: { sm: '12px', md: '14px' },
                      }}
                    >
                      {review.studentReview}
                    </Typography>
                  </Box>
                  <Box>
                    <Rating name="read-only" size='small' value={review.studentRating} readOnly />
                    <Typography
                      sx={{
                        fontSize: { sm: '12px', md: '14px', color: 'gray', textAlign: 'center' },
                      }}
                    >
                      date: {review.date}
                    </Typography>
                  </Box>
                </Box>
              </Box>
            ))
          }
        </Card>
      </Box>

      {/* courses reviewd */}
      <Typography
        sx={{
          fontSize: { xs: '20px', sm: '26px' },
          fontWeight: 'bold',
          color: '#355E3B',
          textTransform: 'capitalize',
        }}
      >
        Courses you have reviewed
      </Typography>
      <CourseReviews courses={courses} />

      {/* courses to review */}
      <Typography
        sx={{
          fontSize: { xs: '20px', sm: '26px' },
          fontWeight: 'bold',
          color: '#355E3B',
          textTransform: 'capitalize',
        }}
      >
        Courses you can review
      </Typography>
      <CourseReviews courses={courses} />

    </Box>
  )
}

export default MyReviews