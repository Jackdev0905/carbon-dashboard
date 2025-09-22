"use client";

import { useEffect, useState } from "react";
import { fetchCompanies } from "@/lib/api";
import { Company } from "@/lib/types";
import Link from "next/link";
import { Spinner } from "@/components/ui/Spinner";

export default function CompaniesPage() {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCompanies().then((data) => {
      setCompanies(data);
      setLoading(false);
    });
  }, []);

  return (
    <div>
      <h2 className="text-lg sm:text-2xl font-bold mb-4">Companies</h2>
      <ul className="space-y-3">
        {loading ? (
          <Spinner size={4} />
        ) : (
          companies.map((c) => (
            <li key={c.id} className="p-2 sm:p-4 bg-white rounded shadow">
              <Link href={`/companies/${c.id}`}>
                <span className="text-xs sm:text-base font-semibold hover:underline">{c.name}</span>
              </Link>
              <p className="text-xs sm:text-sm text-gray-500">Country: {c.country}</p>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}
