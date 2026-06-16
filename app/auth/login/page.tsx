"use client"

import { loginSchema } from "@/app/schemas/auth";
import { 
    Card,
    CardContent,
    CardHeader,
    CardTitle,
    CardDescription
 } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { FieldGroup, Field, FieldLabel } from "@/components/ui/field";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { Button, buttonVariants } from "@/components/ui/button";
import z from "zod";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { Loader } from "lucide-react";

export default function Login() {
    const [isPending, startTransition] = useTransition()
    const router = useRouter()
    const form = useForm({
        resolver: zodResolver(loginSchema),
        defaultValues: {
            email: "",
            password: "",
        }
    })

    async function onSubmit(data: z.infer<typeof loginSchema>) {
        startTransition(async () => {
            await authClient.signIn.email({
                email: data.email,
                password: data.password,
                fetchOptions: {
                    onSuccess: () => {
                        toast.success('Login berhasil')
                        router.push('/')
                    },
                    onError: (err) => {
                        toast.error(err.error.message)
                    }
                }
            })
        })
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>Login</CardTitle>
                <CardDescription>
                    Masuk ke akun anda untuk melanjutkan.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <form className="space-y-4" onSubmit={form.handleSubmit(onSubmit)}>
                    <FieldGroup>
                        <Controller
                            name="email"
                            control={form.control}
                            render={({field, fieldState}) => (
                                <Field>
                                    <FieldLabel>Email</FieldLabel>
                                    <Input aria-invalid={fieldState.invalid} className="py-4" placeholder="mutawakkil@example.com" {...field}/>
                                </Field>
                            )}/>
                    </FieldGroup>
                    <FieldGroup>
                        <Controller
                            name="password"
                            control={form.control}
                            render={({field, fieldState}) => (
                                <Field>
                                    <FieldLabel>Password</FieldLabel>
                                    <Input aria-invalid={fieldState.invalid} type="password" className="py-4" placeholder="••••••••" {...field}/>
                                </Field>
                            )}/>
                    </FieldGroup>
                    <Button type="submit" className={`${buttonVariants({variant: "default"})} w-full py-5 cursor-pointer`} disabled={isPending}>
                        {isPending ? (
                            <>
                                <Loader className="size-4 animate-spin"/>
                                <span>Loading...</span>
                            </>
                        ) : <span>Login</span>}
                    </Button>
                </form>
            </CardContent>
        </Card>
    )
}