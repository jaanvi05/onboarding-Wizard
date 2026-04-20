export interface PersonalProfile {
  name: string;
  age: string;
  email: string;
  profilePicture: string;
}

export interface PaymentInfo {
  cardNumber: string;
  expiryMonth: string;
  expiryYear: string;
  cvv: string;
}

export interface OnboardingState {
  currentStep: number;
  completed: boolean;
  showSuccess: boolean;
  personalProfile: PersonalProfile;
  favoriteSongs: string[];
  paymentInfo: PaymentInfo;
}

export interface AuthState {
  isAuthenticated: boolean;
  username: string;
}