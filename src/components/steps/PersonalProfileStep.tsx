import { Formik, Form } from "formik";
import * as Yup from "yup";
import { useAppDispatch, useAppSelector } from "../../app/hooks";

import {
    nextStep,
    savePersonalProfile,
} from "../../features/onboarding/onboardingSlice";
import OnboardingStepper from "../OnboardingStepper";

import {
    Box,
    Button,
    Card,
    CardContent,
    TextField,
    Typography,
    Avatar,
} from "@mui/material";

const MAX_PROFILE_IMAGE_SIZE = 2 * 1024 * 1024;

const validationSchema = Yup.object({
    name: Yup.string()
        .matches(/^[A-Za-z ]+$/, "Only alphabets allowed")
        .required("Name is required"),

    age: Yup.string()
        .matches(/^[0-9]+$/, "Only numbers allowed")
        .required("Age is required"),

    email: Yup.string()
        .email("Invalid email format")
        .required("Email is required"),
});

const PersonalProfileStep = () => {
    const dispatch = useAppDispatch();
    const data = useAppSelector((state) => state.onboarding.personalProfile);

    return (
        <Box
            sx={{
                minHeight: "100vh",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                bgcolor: "#f7f9fc",
                px: 2,
            }}
        >
            <Card sx={{ width: "100%", maxWidth: 500, borderRadius: 4, boxShadow: 4 }}>
                <CardContent sx={{ p: 4 }}>
                    <OnboardingStepper activeStep={1} />

                    <Typography variant="body2" align="center" sx={{ mb: 3 }}>
                        Step 1 of 3
                    </Typography>

                    <Formik
                        initialValues={data}
                        validationSchema={validationSchema}
                        enableReinitialize
                        onSubmit={(values) => {
                            dispatch(savePersonalProfile(values));
                            dispatch(nextStep());
                        }}
                    >
                        {({
                            values,
                            handleChange,
                            errors,
                            touched,
                            handleBlur,
                            setFieldValue,
                            setFieldError,
                            setFieldTouched,
                        }) => (
                            <Form>
                                <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}>
                                    <TextField
                                        label="Full Name"
                                        name="name"
                                        value={values.name}
                                        onChange={(e) => {
                                            const val = e.target.value;
                                            if (/^[A-Za-z ]*$/.test(val)) {
                                                setFieldValue("name", val);
                                            }
                                        }}
                                        error={touched.name && Boolean(errors.name)}
                                        helperText={touched.name && errors.name}
                                        fullWidth
                                    />

                                    <TextField
                                        label="Age"
                                        name="age"
                                        value={values.age}
                                        onBlur={handleBlur}
                                        slotProps={{ htmlInput: { inputMode: "numeric" } }}
                                        onChange={(e) => {
                                            const val = e.target.value;
                                            if (/^\d*$/.test(val)) {
                                                setFieldValue("age", val);
                                            }
                                        }}
                                        error={touched.age && Boolean(errors.age)}
                                        helperText={touched.age && errors.age}
                                        fullWidth
                                        required
                                    />

                                    <TextField
                                        label="Email"
                                        name="email"
                                        type="email"
                                        value={values.email}
                                        onBlur={handleBlur}
                                        onChange={handleChange}
                                        error={touched.email && Boolean(errors.email)}
                                        helperText={touched.email && errors.email}
                                        fullWidth
                                        required
                                    />

                                    <Box>
                                        <Button variant="outlined" component="label" fullWidth>
                                            {values.profilePicture ? "Replace Profile Picture" : "Upload Profile Picture"}
                                            <input
                                                type="file"
                                                hidden
                                                accept="image/*"
                                                onChange={(event) => {
                                                    const file = event.currentTarget.files?.[0];
                                                    setFieldTouched("profilePicture", true, false);

                                                    if (!file) {
                                                        return;
                                                    }

                                                    if (!file.type.startsWith("image/")) {
                                                        setFieldError("profilePicture", "Please choose a valid image file");
                                                        return;
                                                    }

                                                    if (file.size > MAX_PROFILE_IMAGE_SIZE) {
                                                        setFieldError("profilePicture", "Image must be smaller than 2MB");
                                                        return;
                                                    }

                                                    const reader = new FileReader();
                                                    reader.onloadend = () => {
                                                        setFieldValue("profilePicture", reader.result);
                                                        setFieldError("profilePicture", undefined);
                                                    };
                                                    reader.readAsDataURL(file);
                                                }}
                                            />
                                        </Button>

                                        {touched.profilePicture && errors.profilePicture && (
                                            <Typography color="error" variant="body2" sx={{ mt: 1 }}>
                                                {errors.profilePicture}
                                            </Typography>
                                        )}

                                        {values.profilePicture && (
                                            <Box
                                                sx={{
                                                    display: "flex",
                                                    justifyContent: "center",
                                                    mt: 2,
                                                    flexDirection: "column",
                                                    alignItems: "center",
                                                    gap: 1.5,
                                                }}
                                            >
                                                <Avatar
                                                    src={values.profilePicture}
                                                    sx={{ width: 80, height: 80 }}
                                                />

                                                <Button
                                                    type="button"
                                                    color="error"
                                                    variant="text"
                                                    onClick={() => {
                                                        setFieldValue("profilePicture", "");
                                                        setFieldTouched("profilePicture", false, false);
                                                        setFieldError("profilePicture", undefined);
                                                    }}
                                                >
                                                    Remove Picture
                                                </Button>
                                            </Box>
                                        )}
                                    </Box>

                                    <Button
                                        type="submit"
                                        variant="contained"
                                        size="large"
                                        fullWidth
                                    >
                                        Next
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

export default PersonalProfileStep;