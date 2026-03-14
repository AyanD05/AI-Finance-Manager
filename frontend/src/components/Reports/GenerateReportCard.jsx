import React, { useState } from "react";
import {
  Card,
  CardContent,
  Typography,
  Box,
  Select,
  MenuItem,
  Button
} from "@mui/material";

import TrendingUpIcon from "@mui/icons-material/TrendingUp";

const GenerateReportCard = () => {

  const [reportType, setReportType] = useState("Monthly Summary");
  const [month, setMonth] = useState("March 2026");
  const [format, setFormat] = useState("PDF");

  const handleGenerate = () => {
    console.log({
      reportType,
      month,
      format
    });
  };

  return (
    <Card
      sx={{
        borderRadius: 4,
        boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
        p: 3
      }}
    >
      <CardContent>

        {/* Title */}
        <Typography variant="h5" fontWeight="bold" mb={3}>
          Generate New Report
        </Typography>

        {/* Controls */}
        <Box
          display="flex"
          gap={5}
          flexWrap="wrap"
          alignItems="center"
        >

          {/* Report Type */}
          <Select
            value={reportType}
            onChange={(e) => setReportType(e.target.value)}
            sx={{
              minWidth: 220,
              borderRadius: 3,
              bgcolor: "#f5f7f9"
            }}
          >
            <MenuItem value="Monthly Summary">
              Monthly Summary
            </MenuItem>

            <MenuItem value="Expense Breakdown">
              Expense Breakdown
            </MenuItem>

            <MenuItem value="Income Report">
              Income Report
            </MenuItem>
          </Select>

          {/* Month */}
          <Select
            value={month}
            onChange={(e) => setMonth(e.target.value)}
            sx={{
              minWidth: 220,
              borderRadius: 3,
              bgcolor: "#f5f7f9"
            }}
          >
            <MenuItem value="March 2026">March 2026</MenuItem>
            <MenuItem value="February 2026">February 2026</MenuItem>
            <MenuItem value="January 2026">January 2026</MenuItem>
          </Select>

          {/* Format */}
          <Select
            value={format}
            onChange={(e) => setFormat(e.target.value)}
            sx={{
              minWidth: 180,
              borderRadius: 3,
              bgcolor: "#f5f7f9"
            }}
          >
            <MenuItem value="PDF">PDF</MenuItem>
            <MenuItem value="CSV">CSV</MenuItem>
            <MenuItem value="Excel">Excel</MenuItem>
          </Select>

          {/* Generate Button */}
          <Button
            variant="contained"
            startIcon={<TrendingUpIcon />}
            onClick={handleGenerate}
            sx={{
              borderRadius: 3,
              px: 4,
              py: 1.4,
              textTransform: "none",
              fontSize: "16px"
            }}
          >
            Generate Report
          </Button>

        </Box>

      </CardContent>
    </Card>
  );
};

export default GenerateReportCard;