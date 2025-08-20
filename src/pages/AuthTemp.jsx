import { Box } from '@mui/material'
import React from 'react'
import { Outlet } from 'react-router'

const AuthTemp = ({ children }) => {
    return (
        <>
            <Box
                sx={{
                    display:"flex",
                    flexDirection: 'column',
                    justifyContent:"center",
                    alignItems:"center",
                    gap: 2,
                    width:"100%",
                    height:"100vh",
                }}
            >
                { <Outlet />}
            </Box>
        </>
    )
}

export default AuthTemp