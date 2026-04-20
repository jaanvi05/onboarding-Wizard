import { useAppSelector } from "../app/hooks";
import PersonalProfileStep from "../components/steps/PersonalProfileStep";
import FavoriteSongsStep from "../components/steps/FavoriteSongsStep";
import PaymentInfoStep from "../components/steps/PaymentInfoStep";

const OnboardingPage = () => {
  const currentStep = useAppSelector((state) => state.onboarding.currentStep);

  if (currentStep === 1) return <PersonalProfileStep />;
  if (currentStep === 2) return <FavoriteSongsStep />;
  if (currentStep === 3) return <PaymentInfoStep />;
  return <PaymentInfoStep />;

};

export default OnboardingPage;