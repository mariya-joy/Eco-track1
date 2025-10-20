import React, { useState } from "react";
import {
  Box,
  Typography,
  TextField,
  Button,
  Grid,
  CircularProgress,
  FormControlLabel,
  Checkbox,
  useTheme,
} from "@mui/material";
import { useSaveCarbonDataMutation } from "state/api";

const CarbonSaveForm = () => {
  const theme = useTheme();

  // Today's date
  const today = new Date();
  const maxYear = today.getFullYear();
  const maxMonth = today.getMonth() + 1;
  const maxDay = today.getDate();

  // Date states
  const [year, setYear] = useState(maxYear);
  const [month, setMonth] = useState(maxMonth);
  const [day, setDay] = useState(maxDay);

  // Transport
  const [mileage, setMileage] = useState("");
  const [distTravelled, setDistTravelled] = useState("");
  const [isPublicTransport, setIsPublicTransport] = useState(false);
  const [numPassengers, setNumPassengers] = useState(1);

  // Electricity resources
  const [acHours, setAcHours] = useState("");
  const [acPeople, setAcPeople] = useState(1);

  const [fanHours, setFanHours] = useState("");
  const [fanPeople, setFanPeople] = useState(1);

  const [lightHours, setLightHours] = useState("");
  const [lightPeople, setLightPeople] = useState(1);

  const [otherHours, setOtherHours] = useState("");
  const [otherPeople, setOtherPeople] = useState(1);

  const [others, setOthers] = useState("");

  const [saveCarbonData, { isLoading, isError }] = useSaveCarbonDataMutation();

  const handleSubmit = async () => {
    // Basic validation
    if (!year || !month || !day || !mileage || !distTravelled) {
      alert("Please fill in all required fields.");
      return;
    }

    if (year < 2000 || year > maxYear) {
      alert(`Year must be between 2000 and ${maxYear}.`);
      return;
    }

    const maxDaysInMonth = new Date(year, month, 0).getDate();
    if (day < 1 || day > maxDaysInMonth) {
      alert(`Day must be between 1 and ${maxDaysInMonth}.`);
      return;
    }

    // Calculate per-person electricity
    const electricityUsage =
      (acHours / acPeople || 0) +
      (fanHours / fanPeople || 0) +
      (lightHours / lightPeople || 0) +
      (otherHours / otherPeople || 0);

    try {
      await saveCarbonData({
        year: Number(year),
        month: Number(month),
        day: Number(day),
        mileage: Number(mileage),
        distTravelled: Number(distTravelled),
        isPublicTransport,
        numPassengers: isPublicTransport ? Number(numPassengers) : 1,
        electricityUsage,
        acHours: Number(acHours || 0),
        acPeople: Number(acPeople || 1),
        fanHours: Number(fanHours || 0),
        fanPeople: Number(fanPeople || 1),
        lightHours: Number(lightHours || 0),
        lightPeople: Number(lightPeople || 1),
        otherHours: Number(otherHours || 0),
        otherPeople: Number(otherPeople || 1),
        others: Number(others || 0),
      }).unwrap();

      // Reset form except date
      setMileage("");
      setDistTravelled("");
      setAcHours("");
      setAcPeople(1);
      setFanHours("");
      setFanPeople(1);
      setLightHours("");
      setLightPeople(1);
      setOtherHours("");
      setOtherPeople(1);
      setOthers("");
      setIsPublicTransport(false);
      setNumPassengers(1);

      alert("Data uploaded successfully!");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <Box
      gridColumn="span 12"
      gridRow="span 3"
      backgroundColor={theme.palette.background.alt}
      p="1.5rem"
      borderRadius="0.55rem"
      marginBottom={3}
    >
      <Typography
        variant="h3"
        sx={{ color: theme.palette.secondary[100], fontWeight: "bold" }}
      >
        Upload Carbon Data
      </Typography>

      <Box mt={3}>
        <Grid container spacing={2}>
          {/* Date Inputs */}
          <Grid item xs={4}>
            <TextField
              label="Year"
              type="number"
              value={year}
              onChange={(e) => setYear(Number(e.target.value))}
              fullWidth
            />
          </Grid>
          <Grid item xs={4}>
            <TextField
              select
              label="Month"
              value={month}
              onChange={(e) => setMonth(Number(e.target.value))}
              SelectProps={{ native: true }}
              fullWidth
            >
              {[...Array(12).keys()].map((m) => (
                <option key={m + 1} value={m + 1}>
                  {m + 1}
                </option>
              ))}
            </TextField>
          </Grid>
          <Grid item xs={4}>
            <TextField
              label="Day"
              type="number"
              value={day}
              onChange={(e) => setDay(Number(e.target.value))}
              fullWidth
            />
          </Grid>

          {/* Transport */}
          <Grid item xs={6}>
            <TextField
              label="Mileage (km/l)"
              type="number"
              value={mileage}
              onChange={(e) => setMileage(e.target.value)}
              fullWidth
            />
          </Grid>
          <Grid item xs={6}>
            <TextField
              label="Distance Travelled (km)"
              type="number"
              value={distTravelled}
              onChange={(e) => setDistTravelled(e.target.value)}
              fullWidth
            />
          </Grid>

          {/* Electricity Appliances */}
          <Grid item xs={6}>
            <TextField
              label="AC Hours"
              type="number"
              value={acHours}
              onChange={(e) => setAcHours(e.target.value)}
              fullWidth
            />
          </Grid>
          <Grid item xs={6}>
            <TextField
              label="People Sharing AC"
              type="number"
              value={acPeople}
              onChange={(e) => setAcPeople(e.target.value)}
              fullWidth
            />
          </Grid>

          <Grid item xs={6}>
            <TextField
              label="Fan Hours"
              type="number"
              value={fanHours}
              onChange={(e) => setFanHours(e.target.value)}
              fullWidth
            />
          </Grid>
          <Grid item xs={6}>
            <TextField
              label="People Sharing Fan"
              type="number"
              value={fanPeople}
              onChange={(e) => setFanPeople(e.target.value)}
              fullWidth
            />
          </Grid>

          <Grid item xs={6}>
            <TextField
              label="Light Hours"
              type="number"
              value={lightHours}
              onChange={(e) => setLightHours(e.target.value)}
              fullWidth
            />
          </Grid>
          <Grid item xs={6}>
            <TextField
              label="People Sharing Lights"
              type="number"
              value={lightPeople}
              onChange={(e) => setLightPeople(e.target.value)}
              fullWidth
            />
          </Grid>

          <Grid item xs={6}>
            <TextField
              label="Other Appliance Hours"
              type="number"
              value={otherHours}
              onChange={(e) => setOtherHours(e.target.value)}
              fullWidth
            />
          </Grid>
          <Grid item xs={6}>
            <TextField
              label="People Sharing Other Appliances"
              type="number"
              value={otherPeople}
              onChange={(e) => setOtherPeople(e.target.value)}
              fullWidth
            />
          </Grid>

          {/* Others CO2 */}
          <Grid item xs={6}>
            <TextField
              label="Others (KGs CO2)"
              type="number"
              value={others}
              onChange={(e) => setOthers(e.target.value)}
              fullWidth
            />
          </Grid>

          {/* Public Transport */}
          <Grid item xs={6}>
            <FormControlLabel
              control={
                <Checkbox
                  checked={isPublicTransport}
                  onChange={(e) => {
                    setIsPublicTransport(e.target.checked);
                    if (!e.target.checked) setNumPassengers(1);
                  }}
                />
              }
              label="Public Transport"
            />
          </Grid>

          <Grid item xs={6}>
            <TextField
              label="Number of Passengers"
              type="number"
              value={numPassengers}
              onChange={(e) => setNumPassengers(e.target.value)}
              disabled={!isPublicTransport}
              fullWidth
            />
          </Grid>
        </Grid>
      </Box>

      <Button
        variant="outlined"
        color="secondary"
        onClick={handleSubmit}
        disabled={isLoading}
        sx={{ mt: 4, fontSize: 15, p: 2, paddingInline: 4 }}
      >
        {isLoading ? <CircularProgress size={24} /> : "Upload Data"}
      </Button>

      {isError && (
        <Typography variant="body1" color="error" sx={{ mt: 2 }}>
          Error uploading data. Please try again.
        </Typography>
      )}
    </Box>
  );
};

export default CarbonSaveForm;
