import { Box, Step, StepLabel, Stepper } from "@mui/material";

const steps = ["Profile", "Songs", "Payment"];

interface OnboardingStepperProps {
    activeStep: number;
}

const OnboardingStepper = ({ activeStep }: OnboardingStepperProps) => {
    return (
        <Box sx={{ mb: 4 }}>
            <Stepper activeStep={Math.max(0, activeStep - 1)} alternativeLabel>
                {steps.map((label) => (
                    <Step key={label}>
                        <StepLabel>{label}</StepLabel>
                    </Step>
                ))}
            </Stepper>
        </Box>
    );
};

export default OnboardingStepper;