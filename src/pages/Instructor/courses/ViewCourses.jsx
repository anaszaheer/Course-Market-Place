import { Box, Button, Paper, Typography } from '@mui/material'
import React from 'react'
import { DataGrid } from '@mui/x-data-grid';

const ViewCourse = () => {

  const rows = [
    { id: 1, title: 'Snow', description: 'Jon', price: 35 },
    { id: 2, title: 'Lannister', description: 'Cersei', price: 42 },
    { id: 3, title: 'Lannister', description: 'Jaime', price: 45 },
    { id: 4, title: 'Stark', description: 'Arya', price: 16 },
    { id: 5, title: 'Targaryen', description: 'Daenerys', price: null },
    { id: 6, title: 'Melisandre', description: null, price: 150 },
    { id: 7, title: 'Clifford', description: 'Ferrara', price: 44 },
    { id: 8, title: 'Frances', description: 'Rossini', price: 36 },
    { id: 9, title: 'Roxie', description: 'Harvey', price: 65 },
  ];

  const paginationModel = { page: 0, pageSize: 5 };

  const columns = [
    { field: 'id', headerName: 'ID', flex: 0.5 },
    { field: 'title', headerName: 'Title', flex: 1.2 },
    { field: 'description', headerName: 'Description', flex: 1.8 },
    { field: 'price', headerName: 'Price', flex: 1 },
    {
      field: 'action',
      headerName: 'Actions',
      flex: 1,
      minWidth: 100,
      renderCell: (params) => {
        const handleButtonClick = (event) => {
          event.stopPropagation();
          console.log('Button clicked for row:', params.row);
        };
        return (
          <Button
            variant='contained'
            color='error'
            size='small'
            onClick={handleButtonClick}
          >
            Delete
          </Button>
        );
      },
    }
  ];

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
        View Courses
      </Typography>

      <Box sx={{ width: '100%', px: { xs: 1, sm: 2 } }}>

        <Paper sx={{ width: '100%', maxWidth: '100vw', overflow: 'auto' }}>
          <DataGrid
            rows={rows}
            columns={columns}
            initialState={{ pagination: { paginationModel } }}
            pageSizeOptions={[5, 10]}
            checkboxSelection
            sx={{
              border: 0,
              width: '100%',
              '& .MuiDataGrid-columnHeaders': {
                backgroundColor: '#f5f5f5',
              },
              '& .MuiDataGrid-columnHeaderTitle': {
                fontWeight: 'bold',
                fontSize: '15px',
                color: '#000',
              }
            }}
          />
        </Paper>

      </Box>

    </Box>
  )
}

export default ViewCourse