"use client"

import { registerSchema } from "@/app/schemas/auth";
import { 
    Card,
    CardContent,
    CardHeader,
    CardTitle,
    CardDescription
 } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { FieldGroup, Field, FieldLabel, FieldError } from "@/components/ui/field";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { Button, buttonVariants } from "@/components/ui/button";
import z from "zod";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { Loader } from "lucide-react";

export default function Register() {
    const [isPending, startTransition] = useTransition()
    const router = useRouter()
    const form = useForm({
        resolver: zodResolver(registerSchema),
        defaultValues: {
            name: "",
            email: "",
            password: "",
        }
    })

    async function onSubmit(data: z.infer<typeof registerSchema>) {
        startTransition(async () => {
            await authClient.signUp.email({
                email: data.email,
                password: data.password,
                name: data.name,
                fetchOptions: {
                    onSuccess: () => {
                        toast.success('Register berhasil')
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
                <CardTitle>Register</CardTitle>
                <CardDescription>
                    Buat akun anda sekarang untuk memulai perjalanan baru.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <form className="space-y-4" onSubmit={form.handleSubmit(onSubmit)}>
                    <FieldGroup>
                        <Controller
                            name="name"
                            control={form.control}
                            render={({field, fieldState}) => (
                                <Field>
                                    <FieldLabel>Full Name</FieldLabel>
                                    <Input aria-invalid={fieldState.invalid} className="py-4" placeholder="Mutawakkil" {...field}/>
                                    <span>test {fieldState.invalid}</span>
                                    {fieldState.invalid && (
                                        <FieldError errors={[fieldState.error]}/>
                                    )}
                                </Field>
                            )}/>
                    </FieldGroup>
                    <FieldGroup>
                        <Controller
                            name="email"
                            control={form.control}
                            render={({field, fieldState}) => (
                                <Field>
                                    <FieldLabel>Email</FieldLabel>
                                    <Input aria-invalid={fieldState.invalid} className="py-4" placeholder="mutawakkil@example.com" {...field}/>
                                    {fieldState.invalid && (
                                        <FieldError errors={[fieldState.error]}/>
                                    )}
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
                    <Button type="submit" className={`${buttonVariants({variant: "default"})} w-full py-5`} disabled={isPending}>
                        {isPending ? (
                            <>
                                <Loader className="size-4 animate-spin"/>
                                <span>Loading...</span>
                            </>
                        ) : <span>Register</span>}
                    </Button>
                </form>
            </CardContent>
        </Card>
    )
}