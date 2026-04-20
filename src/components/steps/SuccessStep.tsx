import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAppDispatch } from "../../app/hooks";
import { hideSuccessScreen } from "../../features/onboarding/onboardingSlice";

import {
    Box,
    Card,
    CardContent,
    Typography,
    CircularProgress,
} from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

const SuccessStep = () => {
    const dispatch = useAppDispatch();
    const navigate = useNavigate();

    useEffect(() => {
        const timer = setTimeout(() => {
            dispatch(hideSuccessScreen());
            navigate("/home");
        }, 2500);

        return () => clearTimeout(timer);
    }, [dispatch, navigate]);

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
                <CardContent sx={{ p: 5, textAlign: "center" }}>
                    <CheckCircleIcon color="success" sx={{ fontSize: 70, mb: 2 }} />

                    <Typography variant="h4" sx={{ fontWeight: 700 }} gutterBottom>
                        Success!
                    </Typography>

                    <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
                        Your onboarding has been completed successfully.
                    </Typography>

                    {/* Loader */}
                    <CircularProgress />

                    <Typography variant="body2" sx={{ mt: 2 }}>
                        Redirecting to home...
                    </Typography>
                </CardContent>
            </Card>
        </Box>
    );
};

export default SuccessStep;