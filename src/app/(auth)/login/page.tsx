"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, LoginInput } from "@/schemas/auth.schema";
import { loginUser } from "@/lib/auth";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { Card } from "@/components/ui/card";

export default function LoginPage() {
    const router = useRouter();

    const form = useForm<LoginInput>({
        resolver: zodResolver(loginSchema),
    });

    const { mutate, isPending } = useMutation({
        mutationFn: loginUser,
        onSuccess: () => router.push("/dashboard"),
    });

    return (
        <div className="h-screen w-full flex items-center justify-center">
            <Card className="w-full max-w-md p-6">
                <form
                    onSubmit={form.handleSubmit((data) => mutate(data))}
                    className="flex flex-col gap-4"
                >
                    <h2 className="text-xl font-bold text-center uppercase">Login</h2>
                    <input
                        {...form.register("email")}
                        placeholder="Email"
                        className="border p-2"
                    />
                    <input
                        {...form.register("password")}
                        type="password"
                        placeholder="Password"
                        className="border p-2"
                    />
                    <button disabled={isPending} className="bg-black text-white px-4 py-2">
                        Login
                    </button>
                </form>
            </Card>
        </div>
    );
}
