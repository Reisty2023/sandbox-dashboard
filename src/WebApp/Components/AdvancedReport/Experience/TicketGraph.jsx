import React from "react";
import { createUseStyles } from "react-jss";
import {
  AreaChart,
  Area,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  XAxis,
  YAxis,
} from "recharts";
import { format } from "date-fns";

const useStyles = createUseStyles(() => ({
  container: {
    color: "#fff",
    transition: "0.3s ease-in-out",
    width: "100%",
    height: "400px",
  },
}));

const GradientColors = () => {
  return (
    <>
      <linearGradient id="colorView" x1="0" y1="0" x2="0" y2="1">
        <stop offset="30%" stopColor="#00FF47" stopOpacity={1} />
        <stop offset="75%" stopColor="#00FF47" stopOpacity={"45%"} />
        <stop offset="95%" stopColor="#00FF47" stopOpacity={0} />
      </linearGradient>
    </>
  );
};

const TicketGraph = ({ data }) => {
  const classes = useStyles();

  // Format date
  const formatDate = (date) => format(new Date(date), "MMM dd");

  // Prepare and clean data
  const formattedData = data
    ?.map((item) => ({
      Date: item.Date,
      TotalTicketSold: item.TotalTicketSold,
    }))
    .reverse(); // oldest → newest

  return (
    <div className={classes.container}>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={formattedData}>
          <defs>
            <GradientColors />
          </defs>

          <Tooltip
            itemStyle={{
              color: "#fff",
              backgroundColor: "#0A1322",
              fontSize: "10px",
            }}
            contentStyle={{
              backgroundColor: "#0A1322",
              fontSize: "10px",
              fontWeight: 500,
              borderRadius: "5px",
            }}
          />

          <XAxis
            dataKey="Date"
            tickFormatter={formatDate}
            tick={{ fill: "#fff", fontSize: "12px" }}
            stroke="#1a1a1a"
          />

          <YAxis
            tick={{ fill: "#fff", fontSize: "12px" }}
            stroke="#1a1a1a"
            allowDecimals={false}
          />

          <Area
            dataKey="TotalTicketSold"
            type="monotone"
            stroke="#00FF47"
            strokeWidth={3}
            strokeOpacity={1}
            fill="url(#colorView)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default TicketGraph;
