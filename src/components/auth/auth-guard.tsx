"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { api } from "@/lib/axios";

export default function AuthGuard({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();

  useEffect(() => {
    api
      .get("/auth/me")   // 👈 protected API
      .catch(() => router.replace("/login"));
  }, []);

  return <>{children}</>;
}
