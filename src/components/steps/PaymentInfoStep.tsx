import { Formik, Form } from "formik";
import * as Yup from "yup";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { useNavigate } from "react-router-dom";

import {
    markCompleted,
    prevStep,
    savePaymentInfo,
    hideSuccessScreen,
    showSuccessScreen,
} from "../../features/onboarding/onboardingSlice";

import {
    Box,
    Button,
    Card,
    CardContent,
    TextField,
    Typography,
    InputAdornment,
} from "@mui/material";
import OnboardingStepper from "../OnboardingStepper";

const validationSchema = Yup.object({
    cardNumber: Yup.string()
        .matches(/^[0-9]+$/, "Only digits allowed")
        .length(16, "Card number must be exactly 16 digits")
        .required("Card number is required"),

    // expiryMonth: Yup.string()
    //     .matches(/^\d+$/, "Only numbers allowed")
    //     .test("valid-month", "Month must be between 01 and 12", (value) => {
    //         if (!value) return false;
    //         const month = Number(value);
    //         return month >= 1 && month <= 12 && value.length <= 2;
    //     })
    //     .required("Expiry month is required"),
    
    expiryMonth: Yup.string()
  .matches(/^\d+$/, "Only numbers allowed")
  .test("valid-month", "Month must be between 01 and 12", (value) => {
    if (!value) return false;
    const month = Number(value);
    return month >= 1 && month <= 12 && value.length <= 2;
  })
  .test("not-in-past", "Expiry month cannot be in the past", function (value) {
    const { expiryYear } = this.parent;

    if (!value || !expiryYear) return true;

    const currentDate = new Date();
    const currentMonth = currentDate.getMonth() + 1; 
    const currentYear = currentDate.getFullYear() % 100;

    const inputMonth = Number(value);
    const inputYear = Number(expiryYear);

    // If same year, check month
    if (inputYear === currentYear) {
      return inputMonth >= currentMonth;
    }

    return true;
  })
  .required("Expiry month is required"),

    expiryYear: Yup.string()
        .matches(/^\d{2}$/, "Year must be 2 digits")
        .test("valid-year", "Year cannot be in the past", (value) => {
            if (!value) return false;
            const currentYear = new Date().getFullYear() % 100;
            return Number(value) >= currentYear;
        })
        .required("Expiry year is required"),

    cvv: Yup.string()
        .matches(/^[0-9]{1,4}$/, "CVV must be up to 4 digits")
        .required("CVV is required"),
});

const PaymentInfoStep = () => {
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const data = useAppSelector((state) => state.onboarding.paymentInfo);


    const formatCardNumber = (value: string) =>
        value
            .replace(/\D/g, "")
            .slice(0, 16)
            .replace(/(.{4})/g, "$1 ")
            .trim();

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
                    <OnboardingStepper activeStep={3} />

                    <Typography variant="body2" align="center" sx={{ mb: 3 }}>
                        Step 3 of 3
                    </Typography>

                    <Formik
                        initialValues={data}
                        validationSchema={validationSchema}
                        enableReinitialize
                        onSubmit={(values) => {
                            dispatch(savePaymentInfo(values));
                            dispatch(hideSuccessScreen());
                            dispatch(markCompleted());
                            dispatch(showSuccessScreen());
                            navigate("/success");
                        }}
                    >
                        {({
                            values,
                            errors,
                            touched,
                            handleBlur,
                            setFieldValue,
                        }) => (
                            <Form>
                                <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}>

                                    <TextField
                                        label="Card Number"
                                        name="cardNumber"
                                        value={formatCardNumber(values.cardNumber)}
                                        onBlur={handleBlur}
                                        slotProps={{ htmlInput: { inputMode: "numeric" } }}
                                        onChange={(e) => {
                                            setFieldValue("cardNumber", e.target.value.replace(/\D/g, "").slice(0, 16));
                                        }}
                                        error={touched.cardNumber && Boolean(errors.cardNumber)}
                                        helperText={touched.cardNumber && errors.cardNumber}
                                        fullWidth
                                        placeholder="1234 5678 9012 3456"
                                    />

                                    <Box sx={{ display: "flex", gap: 2 }}>
                                        <TextField
                                            label="Expiry Month"
                                            name="expiryMonth"
                                            placeholder="MM"
                                            value={values.expiryMonth}
                                            onBlur={handleBlur}
                                            slotProps={{ htmlInput: { inputMode: "numeric", maxLength: 2 } }}
                                            onChange={(e) => {
                                                const val = e.target.value;
                                                if (/^\d*$/.test(val) && val.length <= 2) {
                                                    setFieldValue("expiryMonth", val);
                                                    if (val.length === 2) {
                                                        const yearInput = document.querySelector<HTMLInputElement>('input[name="expiryYear"]');
                                                        yearInput?.focus();
                                                    }
                                                }
                                            }}
                                            error={touched.expiryMonth && Boolean(errors.expiryMonth)}
                                            helperText={touched.expiryMonth && errors.expiryMonth}
                                            fullWidth

                                        />

                                        <TextField
                                            label="Expiry Year"
                                            name="expiryYear"
                                            placeholder="YY"
                                            value={values.expiryYear}
                                            onBlur={handleBlur}
                                            slotProps={{ htmlInput: { inputMode: "numeric", maxLength: 2 } }}
                                            onChange={(e) => {
                                                const val = e.target.value;
                                                if (/^\d*$/.test(val) && val.length <= 2) {
                                                    setFieldValue("expiryYear", val);
                                                }
                                            }}
                                            error={touched.expiryYear && Boolean(errors.expiryYear)}
                                            helperText={touched.expiryYear && errors.expiryYear}
                                            fullWidth

                                        />
                                    </Box>

                                    <TextField
                                        label="CVV"
                                        name="cvv"
                                        type="password"
                                        value={values.cvv}
                                        onBlur={handleBlur}
                                        onChange={(e) => {
                                            const val = e.target.value;
                                            if (/^\d*$/.test(val) && val.length <= 4) {
                                                setFieldValue("cvv", val);
                                            }
                                        }}
                                        error={touched.cvv && Boolean(errors.cvv)}
                                        helperText={touched.cvv && errors.cvv}
                                        fullWidth
                                        slotProps={{
                                            htmlInput: { inputMode: "numeric", maxLength: 4 },
                                            input: {
                                                endAdornment: <InputAdornment position="end">CVV</InputAdornment>,
                                            },
                                        }}
                                    />

                                    <Box sx={{ display: "flex", gap: 2, mt: 1 }}>
                                        <Button
                                            type="button"
                                            variant="outlined"
                                            fullWidth
                                            onClick={() => {
                                                dispatch(savePaymentInfo(values));
                                                dispatch(prevStep());
                                            }}
                                        >
                                            Back
                                        </Button>

                                        <Button type="submit" variant="contained" fullWidth>
                                            Finish
                                        </Button>
                                    </Box>
                                </Box>
                            </Form>
                        )}
                    </Formik>
                </CardContent>
            </Card>
        </Box>
    );
};

export default PaymentInfoStep;