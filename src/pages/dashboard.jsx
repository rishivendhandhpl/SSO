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


import { Box, Typography, Card, CardContent, Button } from "@mui/material";
import Layout from "../components/layout";
import { LockIcon } from "../assets/icons";
import styles from "../css/dashboard.styles";
import { motion, AnimatePresence } from "framer-motion";

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.20 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, scale: 0.9, y: 20 },
  show: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.3, ease: "easeOut" },
    // transition: { type: "spring", stiffness: 600, damping: 22 }
  },
  exit: { opacity: 0, scale: 0.9, y: 20 },
};

const Dashboard = () => {
  const cards = [
    {
      title: "Net Promoter Score (NPS)",
      subtitle: "Measure Customer Loyalty and Satisfaction",
      premium: true,
      buttonText: "Activate Free Trial",
      buttonVariant: "contained",
      buttonColor: "#2563EB",
    },
    {
      title: "Customer Satisfaction (CSAT)",
      subtitle: "Measure Customer Loyalty and Satisfaction",
      premium: true,
      buttonText: "Coming Soon",
      buttonVariant: "contained",
      buttonColor: "#C0C0C0",
    },
    {
      title: "Customer Effort Score (CES)",
      subtitle: "Measure Customer Loyalty and Satisfaction",
      premium: true,
      buttonText: "Coming Soon",
      buttonVariant: "contained",
      buttonColor: "#C0C0C0",
    },
  ];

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
            {cards.map((card) => (
              <motion.div
                key={card.title}
                variants={cardVariants}
                layout
                whileHover={{
                  scale: 1.03,
                  boxShadow: "0px 12px 18px rgba(0, 0, 0, 0.2)",
                  transition: { duration: 0.2 },
                }}
                whileTap={{
                  scale: 0.97, // small shrink on click
                  transition: { duration: 0.1 },
                }}
                style={{ display: "flex" }}
              >
                <Card sx={styles.card}>
                  <CardContent sx={styles.cardContent}>
                    {/* Title */}
                    <Box sx={styles.cardTitleRow}>
                      <Typography sx={styles.cardTitle}>{card.title}</Typography>
                      <LockIcon size={16} />
                    </Box>

                    {/* Subtitle */}
                    <Typography sx={styles.cardSubtitle}>
                      {card.subtitle}
                    </Typography>

                    {/* Premium Icon */}
                    {card.premium && (
                      <Box sx={styles.premiumContainer}>
                        <Box sx={styles.premiumIconBox}>
                          <LockIcon size={32} style={{ fill: "#6B6B6B" }} />
                        </Box>
                        <Typography sx={styles.premiumText}>Premium</Typography>
                      </Box>
                    )}
                  </CardContent>

                  {/* Button */}
                  <Button
                    fullWidth
                    variant="contained"
                    disabled={card.buttonColor === "#BDBDBD"}
                    sx={{
                      ...styles.cardButton,
                      backgroundColor: card.buttonColor,
                      "&:hover": {
                        backgroundColor:
                          card.buttonColor === "#BDBDBD"
                            // ? "#BDBDBD"
                            // : "#2563EB",
                      },
                    }}
                  >
                    {card.buttonText}
                  </Button>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </Box>
    </>
  );
};

export default Dashboard;
