import React from "react";
import { Card, CardContent, Typography } from "@mui/material";

const TotalGoalsCard = ({ totalGoals }) => {
  return (
    <Card sx={{ borderRadius: 3, boxShadow: "0 2px 8px rgba(0,0,0,0.05)" }}>
      <CardContent>
        <Typography color="text.secondary" gutterBottom>
          Total Goals
        </Typography>

        <Typography variant="h3" fontWeight="bold">
          {totalGoals}
        </Typography>
      </CardContent>
    </Card>
  );
};

export default TotalGoalsCard;