import {
  Card,
  CardContent,
  Typography,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Box
} from "@mui/material";

const categoryData = [
  {
    name: "Food & Dining",
    amount: "₹8,500",
    percent: "22.3%",
    transactions: 10,
    avg: "₹850",
    color: "#0891B2"
  },
  {
    name: "Transportation",
    amount: "₹4,200",
    percent: "11.0%",
    transactions: 14,
    avg: "₹300",
    color: "#06B6D4"
  },
  {
    name: "Shopping",
    amount: "₹6,800",
    percent: "17.8%",
    transactions: 7,
    avg: "₹971",
    color: "#2563EB"
  },
  {
    name: "Entertainment",
    amount: "₹3,200",
    percent: "8.4%",
    transactions: 7,
    avg: "₹457",
    color: "#7C3AED"
  },
  {
    name: "Bills",
    amount: "₹5,500",
    percent: "14.4%",
    transactions: 17,
    avg: "₹324",
    color: "#DB2777"
  },
  {
    name: "Health",
    amount: "₹2,800",
    percent: "7.3%",
    transactions: 7,
    avg: "₹400",
    color: "#F59E0B"
  }
];

export default function CategoryDetails() {
  return (
    <Card sx={{ borderRadius: 4, mt: 4 }}>
      <CardContent>

        <Typography variant="h6" sx={{ mb: 3 }}>
          Category Details
        </Typography>

        <Table>

          <TableHead>
            <TableRow>
              <TableCell>Category</TableCell>
              <TableCell>Amount</TableCell>
              <TableCell>% of Total</TableCell>
              <TableCell>Transactions</TableCell>
              <TableCell align="right">Avg per Transaction</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {categoryData.map((row, index) => (
              <TableRow key={index}>

                <TableCell>
                  <Box display="flex" alignItems="center" gap={2}>
                    
                    {/* colored dot */}
                    <Box
                      sx={{
                        width: 12,
                        height: 12,
                        borderRadius: "50%",
                        backgroundColor: row.color
                      }}
                    />

                    {row.name}

                  </Box>
                </TableCell>

                <TableCell>{row.amount}</TableCell>
                <TableCell>{row.percent}</TableCell>
                <TableCell>{row.transactions}</TableCell>
                <TableCell align="right">{row.avg}</TableCell>

              </TableRow>
            ))}
          </TableBody>

        </Table>

      </CardContent>
    </Card>
  );
}