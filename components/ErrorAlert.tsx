"use client";

import { Alert, AlertTitle, AlertDescription } from "@/components/ui/Alert";
import { TriangleAlert } from "lucide-react";

export default function ErrorAlert({ message }: { message: string }) {
  return (
    <Alert variant="destructive">
      <TriangleAlert className="h-4 w-4" />
      <AlertTitle>Error</AlertTitle>
      <AlertDescription>{message}</AlertDescription>
    </Alert>
  );
}
