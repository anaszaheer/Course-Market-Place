import { Box, Button, Card, Chip, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography } from '@mui/material'
import { LineChart } from '@mui/x-charts/LineChart';

const InstructorHome = () => {

    function createData(title, price, enrolledStudents, averageRating) {
        return { title, price, enrolledStudents, averageRating };
    }
    const rows = [
        createData('Frozen yoghurt', 159, 6.0, 24),
        createData('Ice cream sandwich', 237, 9.0, 37),
        createData('Eclair', 262, 16.0, 24),
        createData('Cupcake', 305, 3.7, 67),
        createData('Gingerbread', 356, 16.0, 49),
    ];

    function createDataReviews(studentName, courseName, rating, comment, date) {
        return { studentName, courseName, rating, comment, date };
    }
    const reviewRows = [
        createDataReviews('Frozen yoghurt', 159, 6.0, 24),
        createDataReviews('Ice cream sandwich', 237, 9.0, 37),
        createDataReviews('Eclair', 262, 16.0, 24),
        createDataReviews('Cupcake', 305, 3.7, 67),
        createDataReviews('Gingerbread', 356, 16.0, 49),
    ];

    const handleEdit = (title) => {
        console.log("Edit clicked for:", title);
        // navigate or open modal
    };

    const handleDelete = (title) => {
        console.log("Delete clicked for:", title);
        // confirm and remove
    };
    return (
        <Box
            sx={{
                display: 'flex',
                flexDirection: 'column',
                gap: 6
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
                    Welcome back, Anas
                </Typography>

                <Chip label='Instructor' variant='filled'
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

            {/* top stats */}
            <Box
                sx={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: 2,
                    flexDirection: 'row',
                    alignItems: 'flex-start',
                    justifyContent: 'space-between',
                    color: 'white'
                }}
            >
                <Card sx={theme => theme.customComponents?.dashboardCard} >
                    <Typography variant="h6">Courses Created</Typography>
                    <Typography variant="h3">20</Typography>
                </Card>
                <Card sx={theme => theme.customComponents?.dashboardCard} >
                    <Typography variant="h6">Courses Enrollments</Typography>
                    <Typography variant="h3">20</Typography>
                </Card>
                <Card sx={theme => theme.customComponents?.dashboardCard} >
                    <Typography variant="h6">Average Rating</Typography>
                    <Typography variant="h3">20</Typography>
                </Card>
                <Card sx={theme => theme.customComponents?.dashboardCard} >
                    <Typography variant="h6">Pending Reviews</Typography>
                    <Typography variant="h3">20</Typography>
                </Card>
            </Box>

            {/* chart */}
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
                    Students Enrolled
                </Typography>
                <LineChart
                    xAxis={[{ data: [1, 2, 3, 5, 8, 10] }]}
                    series={[
                        {
                            data: [2, 5.5, 2, 8.5, 1.5, 5],
                            area: true,
                            color: '#355E3B',
                        },
                    ]}
                    height={350}
                />
            </Box>

            {/* course list */}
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
                    Courses List
                </Typography>

                <TableContainer sx={{ maxHeight: 380, overflow: 'auto' }} component={Paper}>
                    <Table aria-label="simple table">
                        <TableHead sx={{ position: 'sticky', backgroundColor: 'white', top: 0, zIndex: 1 }}>
                            <TableRow>
                                <TableCell sx={{ fontWeight: 'bold' }}>Title</TableCell>
                                <TableCell sx={{ fontWeight: 'bold' }} align="right">Price</TableCell>
                                <TableCell sx={{ fontWeight: 'bold' }} align="right">Enrolled Students</TableCell>
                                <TableCell sx={{ fontWeight: 'bold' }} align="right">Average rating</TableCell>
                                <TableCell sx={{ fontWeight: 'bold' }} align="right">Action</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {rows.map((row) => (
                                <TableRow
                                    key={row.title}
                                    sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
                                >
                                    <TableCell component="th" scope="row">
                                        {row.title}
                                    </TableCell>
                                    <TableCell align="right">{row.price}</TableCell>
                                    <TableCell align="right">{row.enrolledStudents}</TableCell>
                                    <TableCell align="right">{row.averageRating}</TableCell>
                                    <TableCell align="right">
                                        <Button
                                            variant="contained"
                                            size="small"
                                            sx={{ mr: 1 }}
                                            color="primary"
                                            onClick={() => handleEdit(row.title)}
                                        >
                                            Edit
                                        </Button>
                                        <Button
                                            variant="contained"
                                            size="small"
                                            color="error"
                                            onClick={() => handleDelete(row.title)}
                                        >
                                            Delete
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </Box>

            {/* reviews */}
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
                    Reviews
                </Typography>

                <TableContainer sx={{ maxHeight: 380, overflow: 'auto' }} component={Paper}>
                    <Table aria-label="simple table">
                        <TableHead sx={{ position: 'sticky', backgroundColor: 'white', top: 0, zIndex: 1 }}>
                            <TableRow>
                                <TableCell sx={{ fontWeight: 'bold' }}>Student Name</TableCell>
                                <TableCell sx={{ fontWeight: 'bold' }} align="right">Course Name</TableCell>
                                <TableCell sx={{ fontWeight: 'bold' }} align="right">Rating</TableCell>
                                <TableCell sx={{ fontWeight: 'bold' }} align="right">Comments</TableCell>
                                <TableCell sx={{ fontWeight: 'bold' }} align="right">Date</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {reviewRows.map((row) => (
                                <TableRow
                                    key={row.studentName}
                                    sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
                                >
                                    <TableCell component="th" scope="row">
                                        {row.studentName}
                                    </TableCell>
                                    <TableCell align="right">{row.courseName}</TableCell>
                                    <TableCell align="right">{row.rating}</TableCell>
                                    <TableCell align="right">{row.comment}</TableCell>
                                    <TableCell align="right">{row.date}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </Box>
        </Box>
    )
}

export default InstructorHome