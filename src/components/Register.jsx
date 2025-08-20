import { Box, TextField, Button, Typography } from '@mui/material'
import axios from 'axios';
import React, { useState } from 'react';
import { Link } from "react-router-dom";

const Register = () => {

    const [data, setData] = useState({
        fullname: "",
        password: "",
        confirmPassword: ""
    })

    const textfieldHandler = (name, value) => {
        setData(prev => ({
            ...prev,
            [name]: value
        }))
    }

    const submitHandler = (e) => {
        e.preventDefault();

        axios.post('http://localhost:3001/api/register', {
            fullName: data.fullname,
            password: data.password,
            confirmPassword: data.confirmPassword,
        })
            .then(function (response) {
                console.log(response.data);
            })
            .catch(function (error) {
                console.log(error.message);
            });

        setData({
            fullname: "",
            password: "",
            confirmPassword: ""
        })
    }

    return (
        <>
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
                    Register Page
                </Typography>

                <Box
                    component="form"
                    onSubmit={submitHandler}
                    sx={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "30px",
                    }}
                >

                    <TextField
                        id="fullname"
                        label="Full Name"
                        variant="outlined"
                        name="fullname"
                        value={data.fullname}
                        onChange={e => textfieldHandler(e.target.name, e.target.value)}
                    />

                    <TextField
                        id="password"
                        label="Password"
                        variant="outlined"
                        name="password"
                        type="password"
                        value={data.password}
                        onChange={e => textfieldHandler(e.target.name, e.target.value)}
                    />

                    <TextField
                        id="confirmpassword"
                        label="Confirm Password"
                        variant="outlined"
                        name="confirmPassword"
                        type="password"
                        value={data.confirmPassword}
                        onChange={e => textfieldHandler(e.target.name, e.target.value)}
                    />

                    <Button
                        variant="contained"
                        type="submit"
                    >
                        Register
                    </Button>

                </Box>

                <Button
                    variant="contained"
                    component={Link}
                    to="/"
                >
                    Login
                </Button>
            </Box>
        </>
    )
}

export default Register