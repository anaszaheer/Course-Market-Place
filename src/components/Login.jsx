import React, { useState } from 'react'
import { Box, TextField, Button, Typography, Alert, AlertTitle } from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

const Login = () => {
    const navigate = useNavigate()

    const [data, setData] = useState({
        email: "",
        password: ""
    })

    const [errorMessage, setErrorMessage] = useState("");

    const textfieldHandler = (email, value) => {
        setData(prev => ({
            ...prev,
            [email]: value
        }));
    }

    const submitHandler = (e) => {
        e.preventDefault();

        axios.post('http://localhost:3001/api/auth/login', {
            email: data.email,
            password: data.password
        })
            .then(function (response) {
                console.log(response.data);
                localStorage.setItem('token', response.data.token)

                navigate('/student')
            })
            .catch(function (error) {
                console.log(error.response.data);
                if (error.response && error.response.data) {
                    setErrorMessage(error.response.data.message || "Login failed");
                } else {
                    setErrorMessage("Something went wrong");
                }
            })

        setData({
            email: "",
            password: ""
        })
    }

    return (
        <>
            {errorMessage && (
                <Alert severity="error">
                    <AlertTitle>Error</AlertTitle>
                    {errorMessage}
                </Alert>
            )}
            <Box
                sx={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "30px",
                    padding: "30px",
                    boxShadow: "rgba(0, 0, 0, 0.35) 0px 5px 15px",
                    borderRadius: "10px",
                    width: "24%"
                }}
            >

                <Typography
                    variant='h4'
                    sx={{
                        textAlign: "center"
                    }}
                >
                    Login Page
                </Typography>

                <Box
                    onSubmit={submitHandler}
                    component="form"
                    sx={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "30px",
                    }}
                >
                    <TextField
                        id="fullname"
                        label="Email"
                        variant="outlined"
                        name="email"
                        value={data.email}
                        onChange={(e) => textfieldHandler(e.target.name, e.target.value)}
                    />

                    <TextField
                        id="password"
                        label="Password"
                        variant="outlined"
                        name="password"
                        value={data.password}
                        type="password"
                        onChange={(e) => textfieldHandler(e.target.name, e.target.value)}
                    />

                    <Button
                        variant="contained"
                        type="submit"
                    >
                        Login
                    </Button>

                </Box>

                <Button
                    variant="contained"
                    component={Link}
                    to="/register"
                >
                    Register
                </Button>

            </Box>
        </>
    )
}

export default Login