import { motion, AnimatePresence } from "framer-motion";
import { Box, Button, Typography, Modal, Snackbar, Alert } from "@mui/material";
import Layout from "../components/layout";
import styles from "../css/dashboard.styles";
import { useEffect, useState } from "react";
import api from "../services/api";
import { useNavigate, useParams } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import SuccessCheck from "../components/successCheck";

const BillingPage = () => {
  const app_id = useParams().app_id;
  const [plans, setPlans] = useState([]);
  const [openModal, setOpenModal] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [successModalOpen, setsuccessModalOpen] = useState(false);

  // 🔹 Snackbar state
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "error",
  });

  const navigate = useNavigate();

  const token = localStorage.getItem("accessToken");
  const tenant_data = jwtDecode(token);
  const tenant_id = tenant_data.tenant_id;

  const containerVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.2 } },
  };

  useEffect(() => {
    async function fetchPlans() {
      try {
        const response = await api.get("/api/all-plans");
        if (app_id) {
          // If user selected an app, show only its plans
          const filtered = response.data.data.filter(
            (plan) => String(plan.app_id) === String(app_id)
          );
          setPlans(filtered);
        } else {
          // Otherwise show ALL plans
          setPlans(response.data.data);
        }
      } catch (error) {
        console.error("Error fetching plans:", error);
        setSnackbar({
          open: true,
          message: "Failed to load plans. Please try again later.",
          severity: "error",
        });
      }
    }
    fetchPlans();
  }, [app_id]);

  const startSubscription = async () => {
    try {
      const res = await api.post("/api/subscription", {
        plan_id: selectedPlan.razorpay_plan_id, // must be razorpay_plan_id
        tenant_id,
      });

      const subscription = res.data.subscription;
      if (!subscription?.id) {
        alert("Failed to create subscription!");
        setSnackbar({
          open: true,
          message: "Failed to create subscription!",
          severity: "error",
        });
        return;
      }

      const options = {
        key: "rzp_test_RBVy3PXnpveYxf", // replace with your Razorpay key
        subscription_id: subscription.id,
        name: "My App",
        description: `Subscription for ${selectedPlan.app_name}`,
        prefill: {
          name: "John Doe",
          email: "john@example.com",
          contact: "9999999999",
        },
        theme: { color: "#3399cc" },

        handler: async function (response) {
          try {
            const verify = await api.post("/api/verify-subscription", {
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_subscription_id: response.razorpay_subscription_id,
              razorpay_signature: response.razorpay_signature,
            });

            console.log("Verification success:", verify.data);
            setOpenModal(false);
            setsuccessModalOpen(true);
          } catch (err) {
            console.error(
              "Verification failed:",
              err.response?.data || err.message
            );
            setSnackbar({
              open: true,
              message: "Payment verification failed. Please contact support.",
              severity: "error",
            });
          }
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err) {
      console.error(
        "Error creating subscription:",
        err.response?.data || err.message
      );
      setSnackbar({
        open: true,
        message: "Error creating subscription. Try again later.",
        severity: "error",
      });
    }
  };

  return (
    <Box>
      <Layout />
      <Box sx={styles.mainContainer}>
        <Typography
          sx={{ display: "flex", justifyContent: "center", fontSize: "24px" }}
        >
          Plans for Your Needs
        </Typography>
        <Typography
          sx={{
            display: "flex",
            justifyContent: "center",
            fontSize: "16px",
            marginTop: "8px",
          }}
        >
          Select from best plan, ensuring a perfect match. Need more or less?
        </Typography>
        <Typography
          sx={{
            display: "flex",
            justifyContent: "center",
            fontSize: "16px",
            marginBottom: "40px",
          }}
        >
          Customize your subscription for a seamless fit!
        </Typography>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          exit="exit"
          style={styles.cardsContainer}
        >
          <AnimatePresence>
            {plans.map((plan) => (
              <motion.div
                key={plan.plan_id}
                style={{ margin: "14px" }}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
                whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
                whileTap={{ scale: 0.97, transition: { duration: 0.1 } }}
              >
                <Box sx={styles.card}>
                  <Typography sx={styles.cardTitle}>
                    {plan.plan_name}
                  </Typography>
                  <Typography
                    sx={{
                      ...styles.cardSubtitle,
                      marginBottom: "18px",
                    }}
                  >
                    {plan.description}
                  </Typography>
                  <Box
                    sx={{
                      ...styles.cardBody,
                      borderRadius: "6px",
                      border: "1px solid #E9E9E9",
                      marginBottom: "24px",
                    }}
                  >
                    <Typography
                      sx={{
                        fontSize: "48px",
                        fontWeight: 600,
                        marginBottom: "8px",
                      }}
                    >
                      {plan.price}
                      <Typography
                        component="span"
                        sx={{
                          fontSize: "12px",
                          fontWeight: 400,
                          marginLeft: "8px",
                          letterSpacing: "0.36px",
                        }}
                      >
                        /{plan.billing_cycle}
                      </Typography>
                    </Typography>
                  </Box>
                  <Button
                    onClick={() => {
                      setSelectedPlan(plan);
                      setOpenModal(true);
                    }}
                    sx={styles.cardButton}
                  >
                    Choose Plan
                  </Button>
                </Box>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </Box>

      {/* 🔹 Razorpay Modal */}
      <Modal
        open={openModal}
        onClose={() => setOpenModal(false)}
        sx={{
          "& .MuiBackdrop-root": {
            backdropFilter: "blur(7px)",
            transition: "filter 0.9s ease",
          },
        }}
      >
        <Box
          sx={{
            position: "absolute",
            top: "40%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            bgcolor: "white",
            p: "48px",
            width: "420px",
            textAlign: "center",
          }}
        >
          <Typography variant="h5" sx={{ mb: "1px" }}>
            Secure Checkout
          </Typography>
          <Typography mb={2}>
            Fast, safe, and powered by RazorPay for your convenience.
          </Typography>
          <Typography mb={1}>
            You selected: <b>{selectedPlan?.app_name}</b> -{" "}{selectedPlan?.plan_name}
          </Typography>
          <Button
            onClick={startSubscription}
            variant="contained"
            fullWidth
            sx={{
              mb: 2,
              height: "40px",
              backgroundColor: "#2563EB",
              border: "solid 1px #2563EB ",
            }}
          >
            Pay with Razorpay
          </Button>
          <Button
            onClick={() => setOpenModal(false)}
            variant="outlined"
            fullWidth
            sx={{ height: "40px" }}
          >
            Cancel
          </Button>
        </Box>
      </Modal>

      {/* ✅ Separate Success Modal */}
      <Modal
        open={successModalOpen}
        onClose={() => {
          setsuccessModalOpen(false);
          navigate("/dashbaord");
        }}
        sx={{
          "& .MuiBackdrop-root": {
            backdropFilter: "blur(7px)",
          },
        }}
      >
        <Box
          sx={{
            position: "absolute",
            top: "40%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            bgcolor: "background.paper",
            boxShadow: 24,
            p: "40px",
            borderRadius: 2,
            width: 400,
            textAlign: "center",
          }}
        >
          <SuccessCheck size={80} />
          <h2 style={{ marginTop: "18px" }} className="modal-title">
            Success!
          </h2>
          <p className="modal-message" style={{ fontSize: "19px" }}>
            You have subscribed {selectedPlan?.app_name} -{" "}{selectedPlan?.plan_name} plan

          </p>

          <Button
            onClick={() => {
              setsuccessModalOpen(false);
              navigate("/dashboard");
            }}
            variant="contained"
            color="secondary"
            sx={{ mt: 3, width: "308px", height: "38px" }}
          >
            Get Started
          </Button>
        </Box>
      </Modal>

      {/* ✅ Snackbar Component */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          onClose={() => setSnackbar({ ...snackbar, open: false })}
          severity={snackbar.severity}
          variant="filled"
          sx={{ width: "100%" }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default BillingPage;
