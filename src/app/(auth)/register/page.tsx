"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerSchema, RegisterInput } from "@/schemas/auth.schema";
import { registerUser } from "@/lib/auth";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
    const router = useRouter();

    const form = useForm<RegisterInput>({
        resolver: zodResolver(registerSchema),
    });

    const { mutate, isPending } = useMutation({
        mutationFn: registerUser,
        onSuccess: () => router.push("/login"),
    });

    return (
        <form
            onSubmit={form.handleSubmit((data) => mutate(data))}
            className="h-screen flex flex-col items-center justify-center gap-4"
        >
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
                Register
            </button>
        </form>
    );
}
