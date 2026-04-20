import { Formik, Form, FieldArray } from "formik";
import * as Yup from "yup";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import {
    nextStep,
    prevStep,
    saveFavoriteSongs,
} from "../../features/onboarding/onboardingSlice";
import {
    Box,
    Button,
    Card,
    CardContent,
    IconButton,
    TextField,
    Typography,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import AddIcon from "@mui/icons-material/Add";
import OnboardingStepper from "../OnboardingStepper";

const validationSchema = Yup.object({
    songs: Yup.array()
        .of(Yup.string().trim().required("Song name is required, add at least one song"))
        .min(1, "Add at least one song"),
});

const FavoriteSongsStep = () => {
    const dispatch = useAppDispatch();
    const songs = useAppSelector((state) => state.onboarding.favoriteSongs);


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
            <Card sx={{ width: "100%", maxWidth: 600, borderRadius: 4, boxShadow: 4 }}>
                <CardContent sx={{ p: 4 }}>
                    <OnboardingStepper activeStep={2} />

                    <Typography variant="body2" align="center" color="text.secondary" sx={{ mb: 3 }}>
                        Step 2 of 3
                    </Typography>

                    <Formik
                        initialValues={{ songs }}
                        validationSchema={validationSchema}
                        enableReinitialize
                        onSubmit={(values) => {
                            dispatch(saveFavoriteSongs(values.songs));
                            dispatch(nextStep());
                        }}
                    >
                        {({ values, errors, touched, handleBlur, handleChange }) => (
                            (() => {
                                const songErrors = Array.isArray(errors.songs) ? errors.songs : [];
                                const songTouched = Array.isArray(touched.songs) ? touched.songs : [];

                                return (
                                    <Form>
                                        <FieldArray name="songs">
                                            {({ push, remove }) => (
                                                <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                                                    {values.songs.map((song, index) => (
                                                        <Box
                                                            key={index}
                                                            sx={{ display: "flex", gap: 1, alignItems: "center" }}
                                                        >
                                                            <TextField
                                                                label={`Song ${index + 1}`}
                                                                name={`songs.${index}`}
                                                                value={song}
                                                                onBlur={handleBlur}
                                                                onChange={handleChange}
                                                                error={Boolean(songTouched[index] && songErrors[index])}
                                                                helperText={
                                                                    songTouched[index] && typeof songErrors[index] === "string"
                                                                        ? songErrors[index]
                                                                        : undefined
                                                                }
                                                                fullWidth
                                                            />

                                                            {values.songs.length > 1 && (
                                                                <IconButton color="error" onClick={() => remove(index)}>
                                                                    <DeleteIcon />
                                                                </IconButton>
                                                            )}
                                                        </Box>
                                                    ))}

                                                    <Button
                                                        type="button"
                                                        variant="outlined"
                                                        startIcon={<AddIcon />}
                                                        onClick={() => push("")}
                                                        sx={{ alignSelf: "flex-start" }}
                                                    >
                                                        Add Song
                                                    </Button>

                                                    {typeof errors.songs === "string" ? (
                                                        <Typography color="error" variant="body2">
                                                            {errors.songs}
                                                        </Typography>
                                                    ) : null}

                                                    <Box sx={{ display: "flex", gap: 2, mt: 2 }}>
                                                        <Button
                                                            type="button"
                                                            variant="outlined"
                                                            fullWidth
                                                            onClick={() => {
                                                                dispatch(saveFavoriteSongs(values.songs));
                                                                dispatch(prevStep());
                                                            }}
                                                        >
                                                            Back
                                                        </Button>

                                                        <Button type="submit" variant="contained" fullWidth>
                                                            Next
                                                        </Button>
                                                    </Box>
                                                </Box>
                                            )}
                                        </FieldArray>
                                    </Form>
                                );
                            })()
                        )}
                    </Formik>
                </CardContent>
            </Card>
        </Box>
    );
};

export default FavoriteSongsStep;