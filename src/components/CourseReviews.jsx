import { Box, Typography } from '@mui/material'

const CourseReviews = ({ courses }) => {
    return (
        <Box
            sx={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: 4
            }}
        >
            {
                courses.map((course, index) => (
                    <Box key={index} sx={{ flex: '1 1 250px', textAlign: 'center', gap: 2 }}>
                        <Box >
                            <img
                                style={{ width: '100%', maxWidth: '200px', height: 'auto' }}
                                src={course.image}
                            />
                        </Box>
                        <Typography
                            sx={{
                                fontSize: { xs: '16px', sm: '20px' },
                                color: '#355E3B',
                                textTransform: 'capitalize',
                            }}
                        >
                            {course.name}
                        </Typography>
                    </Box>
                ))
            }
        </Box>
    )
}

export default CourseReviews