import AuthGuard from "@/components/auth/auth-guard";

export default function Dashboard() {
  return (
    <AuthGuard>
      <div className="h-screen flex items-center justify-center">
        <h1 className="text-2xl font-bold">Dashboard (Protected)</h1>
      </div>
    </AuthGuard>
  );
}
