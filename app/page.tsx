"use client";
import { useEffect, useState } from "react";
import Sidebar from "@/components/Sidebar";
import { fetchCompanies } from "@/lib/api";
import { Company } from "@/lib/types";
import Chart from "@/components/Chart";
import { Spinner } from "@/components/ui/Spinner";
import ErrorAlert from "@/components/ErrorAlert";
import Card from "@/components/ui/Card";

export default function Dashboard() {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchCompanies()
      .then((data) => {
        setCompanies(data);
        setError(null);
      })
      .catch((err) => setError("Failed to load companies"))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <h1 className="text-lg sm:text-2xl font-bold mb-4">Emissions Overview</h1>

      {loading && <Spinner size={4} />}
      {error && <ErrorAlert message={error} />}

      {!loading && !error && (
        <div className="grid grid-cols-2 gap-6 max-lg:block">
          {companies.map((c) => (
            <Card key={c.id} className="max-lg:mb-4">
              <div className="flex justify-between mb-2">
                 <h2 className="text-xs sm:text-base font-semibold ">{c.name}</h2>
                 <p className="text-xs sm:text-base font-semibold">{c.country}</p>
              </div>
             
              <Chart data={c.emissions} />
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
