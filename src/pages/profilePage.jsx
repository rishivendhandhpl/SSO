import { Box, Button, Card, CardContent, Chip, Grid, Stack, TextField, Typography } from "@mui/material"
import Layout from "../components/layout"
import styles from "../css/dashboard.styles"

const ProfilePage=()=>{
    return(
        <>
        <Layout/>
        <Box  sx={styles.mainContainer}>
          <Typography >Profile</Typography>
 <Box p={3}>
      <Grid container spacing={3}>
        {/* Left Side - Profile */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Profile
              </Typography>

              <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                Personal Details
              </Typography>

              <Grid sx={{display:'flex', flexDirection:'column'}} container spacing={2}>
                <Grid item xs={12}>
                  <TextField label="Tenant Name" fullWidth disabled />
                </Grid>
                <Grid item xs={6}>
                  <TextField label="First Name" fullWidth />
                </Grid>
                <Grid item xs={6}>
                  <TextField label="Last Name" fullWidth />
                </Grid>
                <Grid item xs={6}>
                  <TextField label="Mobile" fullWidth />
                </Grid>
                <Grid item xs={6}>
                  <TextField label="Email" fullWidth />
                </Grid>
                <Grid item xs={12}>
                  <Button variant="contained" fullWidth>
                    Update
                  </Button>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>

        {/* Right Side - Subscriptions & Trial Tools */}
        <Grid item xs={12} md={6}>
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    My Subscriptions
                  </Typography>
                  <Stack spacing={2}>
                    <Box display="flex" justifyContent="space-between" alignItems="center">
                      <Typography>NPS</Typography>
                      <Chip label="15 days left" size="small" />
                    </Box>
                    <Box display="flex" justifyContent="space-between" alignItems="center">
                      <Typography>CSAT</Typography>
                      <Chip label="5 days left" color="error" size="small" />
                    </Box>
                    <Box display="flex" justifyContent="space-between" alignItems="center">
                      <Typography>NPS</Typography>
                      <Chip label="15 days left" size="small" />
                    </Box>
                  </Stack>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12}>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    Tools in Trial
                  </Typography>
                  <Stack spacing={2}>
                    <Box display="flex" justifyContent="space-between" alignItems="center">
                      <Typography>NPS</Typography>
                      <Chip label="15 days left" size="small" />
                    </Box>
                    <Box display="flex" justifyContent="space-between" alignItems="center">
                      <Typography>CSAT</Typography>
                      <Chip label="5 days left" color="error" size="medium" sx={{borderRadius:'4px'}} />
                    </Box>
                    <Box display="flex" justifyContent="space-between" alignItems="center">
                      <Typography>NPS</Typography>
                      <Chip label="15 days left" size="small" />
                    </Box>
                  </Stack>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Grid>
      </Grid>
    </Box>
        </Box>
        </>
    )
}

export default ProfilePage