import { Box } from '@mui/material'
import React from 'react'
import Sidebar from '../components/Sidebar'
import { Outlet } from 'react-router'

const PublicLayout = ({ userRole }) => {
    return (
        <Box
            sx={{
                display: "flex"
            }}
        >
            <Sidebar userRole={userRole} />

            <Box
                sx={{
                    flexGrow: 1,
                    padding: 3,
                    minHeight: "100vh",
                    backgroundColor: "#f4f6f8",
                }}
            >
                <Outlet />
            </Box>
        </Box>
    )
}

export default PublicLayout