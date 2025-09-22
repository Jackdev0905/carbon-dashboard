"use client";

import { GhgEmission } from "@/lib/types";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function Chart({ data }: { data: GhgEmission[] }) {
  return (
    <div className=" h-[150px] sm:h-[200px] lg:h-[250px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} className="text-xs sm:text-base">
          <CartesianGrid stroke="#ccc" />
          <XAxis dataKey="yearMonth" />
          <YAxis />
          <Tooltip />
          <Line
            type="monotone"
            dataKey="emissions"
            stroke="#10b981"
            name={`Amount of emission from ${data[0].source}`}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
