const styles = {
  mainContainer: {
    ml: { xs: 0, md: "240px" },
    flexGrow: 1,
    p: { xs: "16px", md: "32px" },
  },

  heading: {
    fontSize: { xs: "16px", md: "20px" },
    fontWeight: 400,
    letterSpacing: "0.15px",
    color: "#000",
    mb: { xs: "16px", md: "32px" },
  },

  cardsContainer: {
    display: "flex",
    justifyContent: { xs: "center", sm: "flex-start" },
    gap: { xs: "16px", md: "34px" },
    flexWrap: "wrap",
  },

  card: {
    width: { xs: "100%", sm: "300px", md: "356px" },
    height: "auto",
    backgroundColor: "#FFFFFF",
    boxShadow: "0px 4px 8px rgba(0, 0, 0, 0.12)",
    borderRadius: "8px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    p: "24px",
    overflow: "hidden",
  },

  cardContent: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
  },

  cardTitleRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },

  cardTitle: {
    fontSize: "18px",
    fontWeight: 600,
    color: "#1E1E1E",
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
  },

  cardSubtitle: {
    fontSize: "14px",
    fontWeight: 400,
    color: "#6B6B6B",
    mb: "32px",
    letterSpacing: "0.42px",
  },

  premiumContainer: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    mb: "16px",
  },

  premiumIconBox: {
    width: "48px",
    height: "48px",
    borderRadius: "50%",
    backgroundColor: "#F5F7FB",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    mb: "16px",
  },

  premiumText: {
    fontSize: "16px",
    fontWeight: 500,
    color: "#6B6B6B",
    mb: "32px",
  },

  cardButton: {
    height: "40px",
    borderRadius: "6px",
    textTransform: "none",
    fontSize: "14px",
    fontWeight: 500,
    mb: "8px",
  },
};

export default styles;
