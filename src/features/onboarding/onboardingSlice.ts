import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { OnboardingState, PaymentInfo, PersonalProfile } from "../../types/onboarding";
import { loadState } from "../../utils/localStorage";

const initialState: OnboardingState =
    loadState<OnboardingState>("onboarding") || {
        currentStep: 1,
        completed: false,
        showSuccess: false,
        personalProfile: {
            name: "",
            age: "",
            email: "",
            profilePicture: "",
        },
        favoriteSongs: [""],
        paymentInfo: {
            cardNumber: "",
            expiryMonth: "",
            expiryYear: "",
            cvv: "",
        },
    };

const onboardingSlice = createSlice({
    name: "onboarding",
    initialState,
    reducers: {
        setStep: (state, action: PayloadAction<number>) => {
            state.currentStep = action.payload;
        },
        nextStep: (state) => {
            if (state.currentStep < 4) state.currentStep += 1;
        },
        prevStep: (state) => {
            if (state.currentStep > 1) state.currentStep -= 1;
        },
        savePersonalProfile: (state, action: PayloadAction<PersonalProfile>) => {
            state.personalProfile = action.payload;
        },
        saveFavoriteSongs: (state, action: PayloadAction<string[]>) => {
            state.favoriteSongs = action.payload;
        },
        savePaymentInfo: (state, action: PayloadAction<PaymentInfo>) => {
            state.paymentInfo = action.payload;
        },
        completeOnboarding: (state) => {
            state.currentStep = 4;
        },
        markCompleted: (state) => {
            state.completed = true;
        },
        showSuccessScreen: (state) => {
            state.showSuccess = true;
            state.currentStep = 4;
        },
        hideSuccessScreen: (state) => {
            state.showSuccess = false;
        },
        resetOnboarding: (state) => {
            state.currentStep = 1;
            state.completed = false;
            state.showSuccess = false;
            state.personalProfile = {
                name: "",
                age: "",
                email: "",
                profilePicture: "",
            };
            state.favoriteSongs = [""];
            state.paymentInfo = {
                cardNumber: "",
                expiryMonth: "",
                expiryYear: "",
                cvv: "",
            };
        },
    },
});

export const {
    setStep,
    nextStep,
    prevStep,
    savePersonalProfile,
    saveFavoriteSongs,
    savePaymentInfo,
    showSuccessScreen,
    hideSuccessScreen,
    completeOnboarding,
    markCompleted,
    resetOnboarding,
} = onboardingSlice.actions;

export default onboardingSlice.reducer;