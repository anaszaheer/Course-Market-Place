import { Box, Button, Paper, Typography } from '@mui/material'
import React from 'react'
import { DataGrid } from '@mui/x-data-grid';

const ViewDeleteStudents = () => {

  const rows = [
    { id: 1, fullName: 'Snow', email: 'Jon', Role: 'student' },
    { id: 2, fullName: 'Lannister', email: 'Cersei', Role: 'student' },
    { id: 3, fullName: 'Lannister', email: 'Jaime', Role: 'student' },
    { id: 4, fullName: 'Stark', email: 'Arya', Role: 'student' },
    { id: 5, fullName: 'Targaryen', email: 'Daenerys', Role: null },
    { id: 6, fullName: 'Melisandre', email: null, Role: 'student' },
    { id: 7, fullName: 'Clifford', email: 'Ferrara', Role: 'student' },
    { id: 8, fullName: 'Frances', email: 'Rossini', Role: 'student' },
    { id: 9, fullName: 'Roxie', email: 'Harvey', Role: 'student' },
  ];

  const paginationModel = { page: 0, pageSize: 5 };

  const columns = [
    { field: 'id', headerName: 'ID', flex: 0.5 },
    { field: 'fullName', headerName: 'Full Name', flex: 1.2 },
    { field: 'email', headerName: 'Email', flex: 1.8 },
    { field: 'Role', headerName: 'Role', flex: 1 },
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

      <Typography
        sx={{
          fontSize: '26px',
          fontWeight: 'bold',
          color: '#355E3B',
          mb: 6
        }}
      >
        View Students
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
              overflowX: 'auto',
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

export default ViewDeleteStudents