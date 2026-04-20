import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import { logout } from "../features/auth/authSlice";
import {
    Box,
    Button,
    Card,
    CardContent,
    Typography,
} from "@mui/material";
import { resetOnboarding } from "../features/onboarding/onboardingSlice";

const HomePage = () => {
const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const username = useAppSelector((state) => state.auth.username);
    const name = useAppSelector((state) => state.onboarding.personalProfile.name);

    const displayName = name || username;

    return (
        <Box
            sx={{
                minHeight: "100vh",
                bgcolor: "#f7f9fc",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                px: 2,
            }}
        >
            <Card sx={{ width: "100%", maxWidth: 650, borderRadius: 4, boxShadow: 4 }}>
                <CardContent sx={{ p: 5, textAlign: "center" }}>
                    <Typography variant="h3" sx={{ fontWeight: 700 }} gutterBottom>
                        Welcome, {displayName} 👋
                    </Typography>

                    <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
                        You have successfully completed the onboarding process.
                    </Typography>

                    <Box sx={{ display: "flex", justifyContent: "center", gap: 2, flexWrap: "wrap" }}>
                    
                          <Button
                            variant="outlined"
                            size="large"
                            onClick={() => {
                                dispatch(resetOnboarding()); 
                                dispatch(logout());
                                navigate("/", { replace: true });
                            }}
                        >
                            Logout
                        </Button>
                    </Box>
                </CardContent>
            </Card>
        </Box>
    );
};

export default HomePage;