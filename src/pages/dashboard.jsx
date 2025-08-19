// // // import { Box, Typography, Card, CardContent, Button } from "@mui/material";
// // // import Layout from "../components/layout";
// // // import { LockIcon } from "../assets/icons";
// // // import styles from "../css/dashboard.styles";

// // // const Dashboard = () => {
// // //   const cards = [
// // //     {
// // //       title: "Net Promoter Score (NPS)",
// // //       subtitle: "Measure Customer Loyalty and Satisfaction",
// // //       premium: true,
// // //       buttonText: "Activate Free Trial",
// // //       buttonVariant: "contained",
// // //       buttonColor: "#1976d2",
// // //     },
// // //     {
// // //       title: "Customer Satisfaction (CSAT)",
// // //       subtitle: "Measure Customer Loyalty and Satisfaction",
// // //       premium: true,
// // //       buttonText: "Coming Soon",
// // //       buttonVariant: "contained",
// // //       buttonColor: "#BDBDBD",
// // //     },
// // //     {
// // //       title: "Customer Effort Score (CES)",
// // //       subtitle: "Measure Customer Loyalty and Satisfaction",
// // //       premium: true,
// // //       buttonText: "Coming Soon",
// // //       buttonVariant: "contained",
// // //       buttonColor: "#BDBDBD",
// // //     },
// // //   ];

// // //   return (
// // //     <>
// // //       <Layout />
// // //       <Box sx={styles.mainContainer}>
// // //         <Typography sx={styles.heading}>
// // //           What do you want to measure today?
// // //         </Typography>

// // //         <Box sx={styles.cardsContainer}>
// // //           {cards.map((card, idx) => (
// // //             <Card key={idx} sx={styles.card}>
// // //               <CardContent sx={styles.cardContent}>
// // //                 {/* Title */}
// // //                 <Box sx={styles.cardTitleRow}>
// // //                   <Typography sx={styles.cardTitle}>{card.title}</Typography>
// // //                   <LockIcon size={16} />
// // //                 </Box>

// // //                 {/* Subtitle */}
// // //                 <Typography sx={styles.cardSubtitle}>
// // //                   {card.subtitle}
// // //                 </Typography>

// // //                 {/* Premium Icon */}
// // //                 {card.premium && (
// // //                   <Box sx={styles.premiumContainer}>
// // //                     <Box sx={styles.premiumIconBox}>
// // //                       <LockIcon size={32} style={{ fill: "#6B6B6B" }} />
// // //                     </Box>
// // //                     <Typography sx={styles.premiumText}>Premium</Typography>
// // //                   </Box>
// // //                 )}
// // //               </CardContent>

// // //               {/* Button */}
// // //               <Button
// // //                 fullWidth
// // //                 variant="contained"
// // //                 disabled={card.buttonColor === "#BDBDBD"}
// // //                 sx={{
// // //                   ...styles.cardButton,
// // //                   backgroundColor: card.buttonColor,
// // //                   "&:hover": {
// // //                     backgroundColor:
// // //                       card.buttonColor === "#BDBDBD" ? "#BDBDBD" : "#1565c0",
// // //                   },
// // //                 }}
// // //               >
// // //                 {card.buttonText}
// // //               </Button>
// // //             </Card>
// // //           ))}
// // //         </Box>
// // //       </Box>
// // //     </>
// // //   );
// // // };

// // // export default Dashboard;

// // import { Box, Typography, Card, CardContent, Button } from "@mui/material";
// // import Layout from "../components/layout";
// // import { LockIcon } from "../assets/icons";
// // import styles from "../css/dashboard.styles";
// // import { motion, AnimatePresence } from "framer-motion";

// // const containerVariants = {
// //   hidden: { opacity: 0 },
// //   show: {
// //     opacity: 1,
// //     transition: {
// //       staggerChildren: 0.15, // delay each card by 0.15s
// //     },
// //   },
// // };

// // const cardVariants = {
// //   hidden: { opacity: 0, scale: 0.9, y: 20 },
// //   show: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.3, ease: "easeOut" } },
// //   exit: { opacity: 0, scale: 0.9, y: 20 },
// // };

// // const Dashboard = () => {
// //   const cards = [
// //     {
// //       title: "Net Promoter Score (NPS)",
// //       subtitle: "Measure Customer Loyalty and Satisfaction",
// //       premium: true,
// //       buttonText: "Activate Free Trial",
// //       buttonVariant: "contained",
// //       buttonColor: "#1976d2",
// //     },
// //     {
// //       title: "Customer Satisfaction (CSAT)",
// //       subtitle: "Measure Customer Loyalty and Satisfaction",
// //       premium: true,
// //       buttonText: "Coming Soon",
// //       buttonVariant: "contained",
// //       buttonColor: "#BDBDBD",
// //     },
// //     {
// //       title: "Customer Effort Score (CES)",
// //       subtitle: "Measure Customer Loyalty and Satisfaction",
// //       premium: true,
// //       buttonText: "Coming Soon",
// //       buttonVariant: "contained",
// //       buttonColor: "#BDBDBD",
// //     },
// //   ];

// //   return (
// //     <>
// //       <Layout />
// //       <Box sx={styles.mainContainer}>
// //         <Typography sx={styles.heading}>
// //           What do you want to measure today?
// //         </Typography>

// //         <motion.div
// //           variants={containerVariants}
// //           initial="hidden"
// //           animate="show"
// //           exit="hidden"
// //           style={{ display: "flex", flexWrap: "wrap", gap: "34px", justifyContent: "inherit" }}
// //         >
// //           <AnimatePresence>
// //             {cards.map((card) => (
// //               <motion.div
// //                 key={card.title}
// //                 variants={cardVariants}
// //                 layout
// //                 style={{ display: "flex" }}
// //               >
// //                 <Card sx={styles.card}>
// //                   <CardContent sx={styles.cardContent}>
// //                     {/* Title */}
// //                     <Box sx={styles.cardTitleRow}>
// //                       <Typography sx={styles.cardTitle}>{card.title}</Typography>
// //                       <LockIcon size={16} />
// //                     </Box>

// //                     {/* Subtitle */}
// //                     <Typography sx={styles.cardSubtitle}>
// //                       {card.subtitle}
// //                     </Typography>

// //                     {/* Premium Icon */}
// //                     {card.premium && (
// //                       <Box sx={styles.premiumContainer}>
// //                         <Box sx={styles.premiumIconBox}>
// //                           <LockIcon size={32} style={{ fill: "#6B6B6B" }} />
// //                         </Box>
// //                         <Typography sx={styles.premiumText}>Premium</Typography>
// //                       </Box>
// //                     )}
// //                   </CardContent>

// //                   {/* Button */}
// //                   <Button
// //                     fullWidth
// //                     variant="contained"
// //                     disabled={card.buttonColor === "#BDBDBD"}
// //                     sx={{
// //                       ...styles.cardButton,
// //                       backgroundColor: card.buttonColor,
// //                       "&:hover": {
// //                         backgroundColor:
// //                           card.buttonColor === "#BDBDBD"
// //                             ? "#BDBDBD"
// //                             : "#1565c0",
// //                       },
// //                     }}
// //                   >
// //                     {card.buttonText}
// //                   </Button>
// //                 </Card>
// //               </motion.div>
// //             ))}
// //           </AnimatePresence>
// //         </motion.div>
// //       </Box>
// //     </>
// //   );
// // };

// // export default Dashboard;

//                                                  // added hover

// import { Box, Typography, Card, CardContent, Button } from "@mui/material";
// import Layout from "../components/layout";
// import { LockIcon } from "../assets/icons";
// import styles from "../css/dashboard.styles";
// import { motion, AnimatePresence } from "framer-motion";

// const containerVariants = {
//   hidden: { opacity: 0 },
//   show: {
//     opacity: 1,
//     transition: {
//       staggerChildren: 0.15, // delay each card by 0.15s
//     },
//   },
// };

// const cardVariants = {
//   hidden: { opacity: 0, scale: 0.9, y: 20 },
//   show: {
//     opacity: 1,
//     scale: 1,
//     y: 0,
//     transition: { duration: 0.3, ease: "easeOut" },
//   },
//   exit: { opacity: 0, scale: 0.9, y: 20 },
// };

// const Dashboard = () => {
//   const cards = [
//     {
//       title: "Net Promoter Score (NPS)",
//       subtitle: "Measure Customer Loyalty and Satisfaction",
//       premium: true,
//       buttonText: "Activate Free Trial",
//       buttonVariant: "contained",
//       buttonColor: "#1976d2",
//     },
//     {
//       title: "Customer Satisfaction (CSAT)",
//       subtitle: "Measure Customer Loyalty and Satisfaction",
//       premium: true,
//       buttonText: "Coming Soon",
//       buttonVariant: "contained",
//       buttonColor: "#BDBDBD",
//     },
//     {
//       title: "Customer Effort Score (CES)",
//       subtitle: "Measure Customer Loyalty and Satisfaction",
//       premium: true,
//       buttonText: "Coming Soon",
//       buttonVariant: "contained",
//       buttonColor: "#BDBDBD",
//     },
//   ];

//   return (
//     <>
//       <Layout />
//       <Box sx={styles.mainContainer}>
//         <Typography sx={styles.heading}>
//           What do you want to measure today?
//         </Typography>

//         <motion.div
//           variants={containerVariants}
//           initial="hidden"
//           animate="show"
//           exit="hidden"
//           style={{
//             display: "flex",
//             flexWrap: "wrap",
//             gap: "34px",
//             justifyContent: "inherit",
//           }}
//         >
//           <AnimatePresence>
//             {cards.map((card) => (
//               <motion.div
//                 key={card.title}
//                 variants={cardVariants}
//                 layout
//                 whileHover={{
//                   scale: 1.03,
//                   boxShadow: "0px 6px 16px rgba(0, 0, 0, 0.2)",
//                   transition: { duration: 0.2 },
//                 }}
//                 style={{ display: "flex" }}
//               >
//                 <Card sx={styles.card}>
//                   <CardContent sx={styles.cardContent}>
//                     {/* Title */}
//                     <Box sx={styles.cardTitleRow}>
//                       <Typography sx={styles.cardTitle}>{card.title}</Typography>
//                       <LockIcon size={16} />
//                     </Box>

//                     {/* Subtitle */}
//                     <Typography sx={styles.cardSubtitle}>
//                       {card.subtitle}
//                     </Typography>

//                     {/* Premium Icon */}
//                     {card.premium && (
//                       <Box sx={styles.premiumContainer}>
//                         <Box sx={styles.premiumIconBox}>
//                           <LockIcon size={32} style={{ fill: "#6B6B6B" }} />
//                         </Box>
//                         <Typography sx={styles.premiumText}>Premium</Typography>
//                       </Box>
//                     )}
//                   </CardContent>

//                   {/* Button */}
//                   <Button
//                     fullWidth
//                     variant="contained"
//                     disabled={card.buttonColor === "#BDBDBD"}
//                     sx={{
//                       ...styles.cardButton,
//                       backgroundColor: card.buttonColor,
//                       "&:hover": {
//                         backgroundColor:
//                           card.buttonColor === "#BDBDBD"
//                             ? "#BDBDBD"
//                             : "#1565c0",
//                       },
//                     }}
//                   >
//                     {card.buttonText}
//                   </Button>
//                 </Card>
//               </motion.div>
//             ))}
//           </AnimatePresence>
//         </motion.div>
//       </Box>
//     </>
//   );
// };

// export default Dashboard;

// added click animation

// import { Box, Typography, Card, CardContent, Button } from "@mui/material";
// import Layout from "../components/layout";
// import { LockIcon } from "../assets/icons";
// import styles from "../css/dashboard.styles";
// import { motion, AnimatePresence } from "framer-motion";
// import withLoader from "../components/withLoader";

// const containerVariants = {
//   hidden: { opacity: 0 },
//   show: {
//     opacity: 1,
//     transition: { staggerChildren: 0.20 },
//   },
// };

// const cardVariants = {
//   hidden: { opacity: 0, scale: 0.9, y: 20 },
//   show: {
//     opacity: 1,
//     scale: 1,
//     y: 0,
//     transition: { duration: 0.3, ease: "easeOut" },
//     // transition: { type: "spring", stiffness: 600, damping: 22 }
//   },
//   exit: { opacity: 0, scale: 0.9, y: 20 },
// };

// const Dashboard = () => {

//   const cards = [
//     {
//       title: "Net Promoter Score (NPS)",
//       subtitle: "Measure Customer Loyalty and Satisfaction",
//       premium: true,
//       buttonText: "Activate Free Trial",
//       buttonVariant: "contained",
//       buttonColor: "#2563EB",
//     },
//     {
//       title: "Customer Satisfaction (CSAT)",
//       subtitle: "Measure Customer Loyalty and Satisfaction",
//       premium: true,
//       buttonText: "Coming Soon",
//       buttonVariant: "contained",
//       buttonColor: "#C0C0C0",
//     },
//     {
//       title: "Customer Effort Score (CES)",
//       subtitle: "Measure Customer Loyalty and Satisfaction",
//       premium: true,
//       buttonText: "Coming Soon",
//       buttonVariant: "contained",
//       buttonColor: "#C0C0C0",
//     },
//   ];

//   return (
//     <>
//       <Layout />
//       <Box sx={styles.mainContainer}>
//         <Typography sx={styles.heading}>
//           What do you want to measure today?
//         </Typography>

//         <motion.div
//           variants={containerVariants}
//           initial="hidden"
//           animate="show"
//           exit="hidden"
//           style={{
//             display: "flex",
//             flexWrap: "wrap",
//             gap: "34px",
//             justifyContent: "inherit",
//           }}
//         >
//           <AnimatePresence>
//             {cards.map((card) => (
//               <motion.div
//                 key={card.title}
//                 variants={cardVariants}
//                 layout
//                 whileHover={{
//                   scale: 1.03,
//                   boxShadow: "0px 12px 18px rgba(0, 0, 0, 0.2)",
//                   transition: { duration: 0.2 },
//                 }}
//                 whileTap={{
//                   scale: 0.97, // small shrink on click
//                   transition: { duration: 0.1 },
//                 }}
//                 style={{ display: "flex" }}
//               >
//                 <Card sx={styles.card}>
//                   <CardContent sx={styles.cardContent}>
//                     {/* Title */}
//                     <Box sx={styles.cardTitleRow}>
//                       <Typography sx={styles.cardTitle}>{card.title}</Typography>
//                       <LockIcon size={16} />
//                     </Box>

//                     {/* Subtitle */}
//                     <Typography sx={styles.cardSubtitle}>
//                       {card.subtitle}
//                     </Typography>

//                     {/* Premium Icon */}
//                     {card.premium && (
//                       <Box sx={styles.premiumContainer}>
//                         <Box sx={styles.premiumIconBox}>
//                           <LockIcon size={32} style={{ fill: "#6B6B6B" }} />
//                         </Box>
//                         <Typography sx={styles.premiumText}>Premium</Typography>
//                       </Box>
//                     )}
//                   </CardContent>

//                   {/* Button */}
//                   <Button
//                     fullWidth
//                     variant="contained"
//                     disabled={card.buttonColor === "#BDBDBD"}
//                     sx={{
//                       ...styles.cardButton,
//                       backgroundColor: card.buttonColor,
//                       "&:hover": {
//                         backgroundColor:
//                           card.buttonColor === "#BDBDBD"
//                             // ? "#BDBDBD"
//                             // : "#2563EB",
//                       },
//                     }}
//                   >
//                     {card.buttonText}
//                   </Button>
//                 </Card>
//               </motion.div>
//             ))}
//           </AnimatePresence>
//         </motion.div>
//       </Box>
//     </>
//   );
// };

// const DashboardWithLoader = withLoader(Dashboard);
// export default DashboardWithLoader

// import React, { useEffect, useState } from "react";
// import { Box, Typography, Card, CardContent, Button } from "@mui/material";
// import Layout from "../components/layout";
// import { LockIcon } from "../assets/icons";
// import styles from "../css/dashboard.styles";
// import { motion, AnimatePresence } from "framer-motion";
// import withLoader from "../components/withLoader";
// import api from "../services/api";

// const containerVariants = {
//   hidden: { opacity: 0 },
//   show: {
//     opacity: 1,
//     transition: { staggerChildren: 0.2 },
//   },
// };

// const cardVariants = {
//   hidden: { opacity: 0, scale: 0.9, y: 20 },
//   show: {
//     opacity: 1,
//     scale: 1,
//     y: 0,
//     transition: { duration: 0.3, ease: "easeOut" },
//   },
//   exit: { opacity: 0, scale: 0.9, y: 20 },
// };

// const Dashboard = () => {
//   const [apps, setApps] = useState([]);

//   useEffect(() => {
//     const fetchStatus = async () => {
//       try {
//         const { data } = await api.get("/api/app-subscription-status");
//         setApps(data);
//         console.log("Fetched app status:", data);
//       } catch (err) {
//         console.error("Error fetching app status:", err);
//       }
//     };

//     fetchStatus();
//   }, []);

//   // Map backend app_name -> card details
//   const cardMeta = {
//     NPS: {
//       title: "Net Promoter Score (NPS)",
//       subtitle: "Measure Customer Loyalty and Satisfaction",
//     },
//     CSAT: {
//       title: "Customer Satisfaction (CSAT)",
//       subtitle: "Measure Customer Loyalty and Satisfaction",
//     },
//     CES: {
//       title: "Customer Effort Score (CES)",
//       subtitle: "Measure Customer Loyalty and Satisfaction",
//     },
//   };

//   // Helper: decide CTA button text & color
//   const getCTA = (status, days_left) => {
//     if (status === "subscribed") {
//       if (days_left <= 5) {
//         return { text: "Renew Subscription", color: "#F00" }; // red warn
//       }
//       return { text: `Subscribed (${days_left} days left)`, color: "#0D9488" }; // green
//     }
//     if (status === "trial") {
//       if (days_left <= 5) {
//         return { text: "Subscribe Now", color: "#2563EB" };
//       }
//       return { text: `Trial (${days_left} days left)`, color: "#2563EB" };
//     }
//     return { text: "Activate free trial", color: "#2563EB" }; // expired case
//   };

//   return (
//     <>
//       <Layout />
//       <Box sx={styles.mainContainer}>
//         <Typography sx={styles.heading}>
//           What do you want to measure today?
//         </Typography>

//         <motion.div
//           variants={containerVariants}
//           initial="hidden"
//           animate="show"
//           exit="hidden"
//           style={{
//             display: "flex",
//             flexWrap: "wrap",
//             gap: "34px",
//             justifyContent: "inherit",
//           }}
//         >
//           <AnimatePresence>
//             {apps.map((app) => {
//               const meta = cardMeta[app.app_name] || {};
//               const { text, color } = getCTA(app.status, app.days_left);

//               return (
//                 <motion.div
//                   key={app.app_id}
//                   variants={cardVariants}
//                   layout
//                   whileHover={{
//                     scale: 1.03,
//                     boxShadow: "0px 12px 18px rgba(0, 0, 0, 0.2)",
//                     transition: { duration: 0.2 },
//                   }}
//                   whileTap={{
//                     scale: 0.97,
//                     transition: { duration: 0.1 },
//                   }}
//                   style={{ display: "flex" }}
//                 >
//                   <Card sx={styles.card}>
//                     <CardContent sx={styles.cardContent}>
//                       {/* Title */}
//                       <Box sx={styles.cardTitleRow}>
//                         <Typography sx={styles.cardTitle}>
//                           {meta.title}
//                         </Typography>
//                         <LockIcon size={16} />
//                       </Box>

//                       {/* Subtitle */}
//                       <Typography sx={styles.cardSubtitle}>
//                         {meta.subtitle}
//                       </Typography>

//                       {/* Premium Icon */}
//                       <Box sx={styles.premiumContainer}>
//                         <Box sx={styles.premiumIconBox}>
//                           <LockIcon size={32} style={{ fill: "#6B6B6B" }} />
//                         </Box>
//                         <Typography sx={styles.premiumText}>
//                           {app.status === "subscribed"
//                             ? "Active"
//                             : app.status === "trial"
//                             ? "Trial"
//                             : "Expired"}
//                         </Typography>
//                       </Box>
//                     </CardContent>

//                     {/* Button */}
//                     <Button
//                       fullWidth
//                       variant="contained"
//                       sx={{
//                         ...styles.cardButton,
//                         backgroundColor: color,
//                         "&:hover": {
//                           backgroundColor: color,
//                         },
//                       }}
//                     >
//                       {text}
//                     </Button>
//                   </Card>
//                 </motion.div>
//               );
//             })}
//           </AnimatePresence>
//         </motion.div>
//       </Box>
//     </>
//   );
// };

// const DashboardWithLoader = withLoader(Dashboard);
// export default DashboardWithLoader;


import React, { useEffect, useState } from "react";
import { Box, Typography, Card, CardContent, Button } from "@mui/material";
import Layout from "../components/layout";
import { LockIcon } from "../assets/icons";
import styles from "../css/dashboard.styles";
import { motion, AnimatePresence } from "framer-motion";
import withLoader from "../components/withLoader";
import api from "../services/api";

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.2 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, scale: 0.9, y: 20 },
  show: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.3, ease: "easeOut" },
  },
  exit: { opacity: 0, scale: 0.9, y: 20 },
};

const Dashboard = () => {
  const [apps, setApps] = useState([]);

  useEffect(() => {
    const fetchStatus = async () => {
      try {
        const { data } = await api.get("/api/app-subscription-status");
        setApps(data);
      } catch (err) {
        console.error("Error fetching app status:", err);
      }
    };

    fetchStatus();
  }, []);

  // Meta data for each app
  const cardMeta = {
    NPS: {
      title: "Net Promoter Score (NPS)",
      subtitle: "Measure Customer Loyalty and Satisfaction",
    },
    CSAT: {
      title: "Customer Satisfaction (CSAT)",
      subtitle: "Measure Customer Loyalty and Satisfaction",
    },
    CES: {
      title: "Customer Effort Score (CES)",
      subtitle: "Measure Customer Loyalty and Satisfaction",
    },
  };

  // Decide card UI based on status + days_left
  const renderCardContent = (app) => {
    const { status, days_left, app_name } = app;
    let buttonText = "";
    let buttonColor = "#2563EB"; // default blue
    let infoText = "";
    let infoColor = "#6B7280"; // default grey

    if (status === "trial") {
      if (days_left > 5) {
        infoText = `${days_left} Days Left`;
        buttonText = "Click to Open";
        buttonColor = "#2563EB";
      } else {
        infoText = `${days_left} Days Left`;
        buttonText = "Subscribe Now";
        buttonColor = "#F97316"; // orange for urgency
      }
    } else if (status === "subscribed") {
      if (days_left > 5) {
        infoText = `Subscribed - ${days_left} Days Left`;
        buttonText = "Click to Open";
        buttonColor = "#22C55E"; // green
      } else {
        infoText = `Subscription Ending - ${days_left} Days`;
        buttonText = "Renew Subscription";
        buttonColor = "#F97316";
      }
    } else {
      // expired
      infoText = `${app_name} Trial Expired!`;
      infoColor = "#DC2626"; // red
      buttonText = "Subscribe to Continue";
      buttonColor = "#2563EB";
    }

    return { buttonText, buttonColor, infoText, infoColor };
  };

  return (
    <>
      <Layout />
      <Box sx={styles.mainContainer}>
        <Typography sx={styles.heading}>
          What do you want to measure today?
        </Typography>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          exit="hidden"
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "34px",
            justifyContent: "inherit",
          }}
        >
          <AnimatePresence>
            {apps.map((app) => {
              const meta = cardMeta[app.app_name] || {};
              const { buttonText, buttonColor, infoText, infoColor } =
                renderCardContent(app);

              return (
                <motion.div
                  key={app.app_id}
                  variants={cardVariants}
                  layout
                  whileHover={{
                    scale: 1.03,
                    boxShadow: "0px 12px 18px rgba(0, 0, 0, 0.2)",
                    transition: { duration: 0.2 },
                  }}
                  whileTap={{
                    scale: 0.97,
                    transition: { duration: 0.1 },
                  }}
                  style={{ display: "flex" }}
                >
                  <Card sx={styles.card}>
                    <CardContent sx={styles.cardContent}>
                      {/* Title */}
                      <Box sx={styles.cardTitleRow}>
                        <Typography sx={styles.cardTitle}>
                          {meta.title}
                        </Typography>
                        <LockIcon size={16} />
                      </Box>

                      {/* Subtitle */}
                      <Typography sx={styles.cardSubtitle}>
                        {meta.subtitle}
                      </Typography>

                      {/* Status info */}
                      <Box sx={{ mt: 2 }}>
                        <Typography
                          sx={{
                            fontSize: "14px",
                            fontWeight: 600,
                            color: infoColor,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: 'center'
                          }}
                        >
                          {infoText}
                        </Typography>
                      </Box>
                    </CardContent>

                    {/* Button */}
                    <Button
                      fullWidth
                      variant="contained"
                      sx={{
                        ...styles.cardButton,
                        backgroundColor: buttonColor,
                        "&:hover": {
                          backgroundColor: buttonColor,
                        },
                      }}
                    >
                      {buttonText}
                    </Button>
                  </Card>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </Box>
    </>
  );
};

const DashboardWithLoader = withLoader(Dashboard);
export default DashboardWithLoader;
