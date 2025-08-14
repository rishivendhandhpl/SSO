import { Box } from "@mui/material";
import FeatureCard from "./FeatureCard";

const DashboardCards = () => {
  return (
    <Box
      sx={{
        display: "flex",
        gap: 3,
        justifyContent: "center",
        mt: 4,
      }}
    >
      <FeatureCard
        title="Net Promoter Score (NPS)"
        subtitle="Measure Customer Loyalty and Satisfaction"
        status="Premium"
        buttonText="Activate Free Trial"
        buttonVariant="contained"
      />
      <FeatureCard
        title="Customer Satisfaction (CSAT)"
        subtitle="Measure Customer Loyalty and Satisfaction"
        status="Premium"
        buttonText="Coming Soon"
        buttonVariant="outlined"
      />
      <FeatureCard
        title="Customer Effort Score (CES)"
        subtitle="Measure Customer Loyalty and Satisfaction"
        status="Premium"
        buttonText="Coming Soon"
        buttonVariant="outlined"
      />
    </Box>
  );
};

export default DashboardCards;
