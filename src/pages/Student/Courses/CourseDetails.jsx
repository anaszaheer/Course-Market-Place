import { Box, Button, Card, Rating, Typography } from '@mui/material'
import React from 'react'

const CourseDetails = () => {

  const comments = [
    { name: 'anas', comment: 'this course is nice this course is nice this course is nice', rating: 2 },
    { name: 'salik', comment: null, rating: 3 },
  ]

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
          Courses Details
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
          gap: 6
        }}
      >

        {/* title and image */}
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}
        >
          <Box>
            <Typography
              sx={{
                fontSize: { xs: '15px', sm: '18px' },
                fontWeight: 'bold',
                color: '#355E3B',
                textTransform: 'capitalize'
              }}
            >
              Title
            </Typography>

            <Typography
              sx={{
                fontSize: { xs: '20px', sm: '26px' },
                fontWeight: 'bold',
                color: '#000',
                textTransform: 'capitalize'
              }}
            >
              Courses Title
            </Typography>
          </Box>
          <img style={{ width: '100%', maxWidth: '120px', height: 'auto' }} src='/images/thumbnail.svg' />
        </Box>

        {/* instructor name */}
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}
        >
          <Box>
            <Typography
              sx={{
                fontSize: { xs: '15px', sm: '18px' },
                fontWeight: 'bold',
                color: '#355E3B',
                textTransform: 'capitalize'
              }}
            >
              Instructor Name
            </Typography>

            <Typography
              sx={{
                fontSize: { xs: '20px', sm: '26px' },
                fontWeight: 'bold',
                color: '#000',
                textTransform: 'capitalize'
              }}
            >
              Muhammad Anas
            </Typography>
          </Box>
        </Box>

        {/* description */}
        <Box>
          <Typography
            sx={{
              fontSize: { xs: '15px', sm: '18px' },
              fontWeight: 'bold',
              color: '#355E3B',
              textTransform: 'capitalize',
              mb: 1
            }}
          >
            Description
          </Typography>

          <Typography
            sx={{
              fontSize: { xs: '16px', sm: '16px' },
              color: '#000',
              maxWidth: '72vw',
              textWrap: 'wrap'
            }}
          >
            It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.
            The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using 'Content here,
            content here', making it look like readable English. Many desktop publishing packages and web page editors now use Lorem Ipsum
            as their default model text, and a search for 'lorem ipsum' will uncover many web sites still in their infancy.
            Various versions have evolved over the years, sometimes by accident, sometimes on purpose (injected humour and the like).
          </Typography>
        </Box>

        {/* price, rating and number of students */}
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'row',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 2,
            mt: 2
          }}
        >
          <Box
            sx={{
              backgroundColor: '#355E3B',
              borderRadius: '12px',
              boxShadow: '0 4px 20px rgba(0,0,0,0.5)',
              flex: '1 1 250px',
              padding: 2
            }}
          >
            <Typography
              variant='h5'
              sx={{
                fontSize: { sm: '24px', md: '22px' },
                color: 'white',
                textTransform: 'capitalize',
                textAlign: 'center'
              }}
            >
              Price
            </Typography>

            <Typography
              variant='h3'
              sx={{
                fontWeight: 'bold',
                color: 'white',
                textAlign: 'center'
              }}
            >
              10
            </Typography>
          </Box>
          <Box
            sx={{
              backgroundColor: '#355E3B',
              borderRadius: '12px',
              boxShadow: '0 4px 20px rgba(0,0,0,0.5)',
              flex: '1 1 250px',
              padding: 2
            }}
          >
            <Typography
              variant='h5'
              sx={{
                fontSize: { sm: '22px', md: '22px' },
                color: 'white',
                textTransform: 'capitalize',
                textAlign: 'center'
              }}
            >
              Average Rating
            </Typography>

            <Typography
              variant='h3'
              sx={{
                fontWeight: 'bold',
                color: 'white',
                textAlign: 'center'
              }}
            >
              10
            </Typography>
          </Box>
          <Box
            sx={{
              backgroundColor: '#355E3B',
              borderRadius: '12px',
              boxShadow: '0 4px 20px rgba(0,0,0,0.5)',
              flex: '1 1 250px',
              padding: 2
            }}
          >
            <Typography
              sx={{
                fontSize: { sm: '22px', md: '22px' },
                color: 'white',
                textTransform: 'capitalize',
                textAlign: 'center'
              }}
            >
              Number of Students
            </Typography>

            <Typography
              variant='h3'
              sx={{
                fontWeight: 'bold',
                color: 'white',
                textAlign: 'center'
              }}
            >
              10
            </Typography>
          </Box>
        </Box>

        {/* rating and comments */}
        <Box>
          <Typography
            sx={{
              fontSize: { xs: '15px', sm: '18px' },
              fontWeight: 'bold',
              color: '#355E3B',
              textTransform: 'capitalize',
              mb: 2
            }}
          >
            Ratings & Comments
          </Typography>
          <Card sx={{ display: 'flex', flexDirection: 'column', p: 2, borderRadius: '8px', boxShadow: 'rgba(0, 0, 0, 0.24) 0px 3px 8px;' }}>
            {
              comments ?
                (
                  comments.map((comment, index) => (
                    <Box
                      key={index}
                      sx={{
                        borderBottom: index !== comments.length - 1 ? '1px solid #ddd' : 'none',
                        pb: 1,
                        mb: 1.5,
                      }}
                    >
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                        <Typography sx={{ textTransform: 'capitalize', fontWeight: 'bold' }}>{comment.name}</Typography>
                        <Rating name="read-only" value={comment.rating || 0} readOnly />
                      </Box>
                      <Typography sx={{ pt: 0.5, wordBreak: 'break-word', wordWrap: 'wrap' }}>{comment.comment || 'no comment'}</Typography>
                    </Box>
                  ))
                ) :
                (
                  <Typography>No comments</Typography>
                )
            }
          </Card>
        </Box>

        {/* enroll button */}
        <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
          <Button variant='contained'>Enroll</Button>
        </Box>

      </Box>

    </Box>
  )
}

export default CourseDetails