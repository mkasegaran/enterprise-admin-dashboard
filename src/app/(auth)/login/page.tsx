"use client";

import { useAuth } from "../../../providers/auth-provider";
import { useRouter } from "next/navigation";
import { Button } from "../../../components/ui/button";

export default function LoginPage() {
  const { login } = useAuth();
  const router = useRouter();

  const handleLogin = (role: "admin" | "user") => {
    login(role);
    router.push("/");
  };

  return (
    <div className="h-screen flex items-center justify-center gap-4">
      <Button onClick={() => handleLogin("admin")}>Login as Admin</Button>
      <Button variant="outline" onClick={() => handleLogin("user")}>
        Login as User
      </Button>
    </div>
  );
}
