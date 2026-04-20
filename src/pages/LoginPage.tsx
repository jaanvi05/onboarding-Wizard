import { Formik, Form } from "formik";
import * as Yup from "yup";
import { useAppDispatch } from "../app/hooks";
import { useNavigate } from "react-router-dom";
import { loginSuccess } from "../features/auth/authSlice";

import {
    Box,
    Button,
    Card,
    CardContent,
    TextField,
    Typography,
    Alert,
} from "@mui/material";

const validationSchema = Yup.object({
    username: Yup.string().trim().required("Username is required"),
    password: Yup.string().required("Password is required"),
});

const LoginPage = () => {
    const dispatch = useAppDispatch();
    const navigate = useNavigate();

    return (
        <Box
            sx={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                height: "100vh",
                bgcolor: "#f5f5f5"
            }}
        >
            <Card sx={{ width: 350, p: 2, boxShadow: 3 }}>
                <CardContent>
                    <Typography variant="h5" sx={{ textAlign: "center" }} gutterBottom>
                        Login
                    </Typography>

                    <Formik
                        initialValues={{ username: "", password: "" }}
                        validationSchema={validationSchema}
                        onSubmit={(values, { setStatus }) => {
                            if (
                                values.username === "user123" &&
                                values.password === "password123"
                            ) {
                                dispatch(loginSuccess(values.username));
                                navigate("/onboarding");
                            } else {
                                setStatus("Invalid username or password");
                            }
                        }}
                    >
                        {({ errors, touched, handleBlur, handleChange, status, values }) => (
                            <Form>
                                <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                                    {status ? <Alert severity="error">{status}</Alert> : null}

                                    <TextField
                                        label="Username"
                                        name="username"
                                        value={values.username}
                                        onBlur={handleBlur}
                                        onChange={handleChange}
                                        error={touched.username && Boolean(errors.username)}
                                        helperText={touched.username && errors.username}
                                        fullWidth
                                    />

                                    <TextField
                                        label="Password"
                                        name="password"
                                        type="password"
                                        value={values.password}
                                        onBlur={handleBlur}
                                        onChange={handleChange}
                                        error={touched.password && Boolean(errors.password)}
                                        helperText={touched.password && errors.password}
                                        fullWidth
                                    />

                                    <Button
                                        type="submit"
                                        variant="contained"
                                        fullWidth
                                        size="large"
                                    >
                                        Login
                                    </Button>
                                </Box>
                            </Form>
                        )}
                    </Formik>
                </CardContent>
            </Card>
        </Box>
    );
};

export default LoginPage;
