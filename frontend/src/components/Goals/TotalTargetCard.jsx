import React from "react";
import { Card, CardContent, Typography } from "@mui/material";

const TotalTargetCard = ({ totalTarget }) => {
  return (
    <Card sx={{ borderRadius: 3, boxShadow: "0 2px 8px rgba(0,0,0,0.05)" }}>
      <CardContent>
        <Typography color="text.secondary" gutterBottom>
          Total Target
        </Typography>

        <Typography variant="h3" fontWeight="bold">
          ₹{totalTarget.toLocaleString()}
        </Typography>
      </CardContent>
    </Card>
  );
};

export default TotalTargetCard;