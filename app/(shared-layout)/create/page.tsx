"use client"

import { postSchema } from "@/app/schemas/post";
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
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { Loader } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";
import { useMutation } from "convex/react";
import {api} from '@/convex/_generated/api'
import { createBlogActions } from "@/app/actions";

export default function CreateRoute() {
    const [isPending, startTransition] = useTransition()
    const router = useRouter()
    const form = useForm({
        resolver: zodResolver(postSchema),
        defaultValues: {
            title: "",
            content: "",
            image: undefined
        }
    })

    const generateUploadUrl = useMutation(api.posts.generateImageUploadUrl)

    async function onSubmit(data: z.infer<typeof postSchema>) {
        startTransition(async () => {
            const uploadUrl = await generateUploadUrl()

            const uploadResult = await fetch(uploadUrl, {
                method: "POST",
                headers: { "Content-Type": data.image.type },
                body: data.image,
            })

            if (!uploadResult.ok) {
                toast.error("Gagal upload gambar")
                return
            }

            const { storageId } = await uploadResult.json()

            await createBlogActions({
                title: data.title,
                content: data.content,
                imageStorageId: storageId,
            })

            toast.success("Post artikel berhasil dibuat")
            router.push("/")
        })
    }

    return (
        <div className="py-12">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Buat Postingan</h1>
                <p className="text-md text-muted-foreground pt-4">Buat postingan artikel anda disini</p>
            </div>

            <Card className="w-full max-w-xl mx-auto">
                <CardHeader>
                    <CardTitle>Buat Artikel</CardTitle>
                    <CardDescription>
                        Buat artikel anda
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form className="space-y-4" onSubmit={form.handleSubmit(onSubmit)}>
                        <FieldGroup>
                            <Controller
                                name="title"
                                control={form.control}
                                render={({field, fieldState}) => (
                                    <Field>
                                        <FieldLabel>Email</FieldLabel>
                                        <Input aria-invalid={fieldState.invalid} className="py-4" placeholder="Judul Artikel" {...field}/>
                                        {fieldState.invalid && (
                                            <FieldError errors={[fieldState.error]}/>
                                        )}
                                    </Field>
                                )}/>
                        </FieldGroup>
                        <FieldGroup>
                            <Controller
                                name="content"
                                control={form.control}
                                render={({field, fieldState}) => (
                                    <Field>
                                        <FieldLabel>Content</FieldLabel>
                                        <Textarea aria-invalid={fieldState.invalid} className="" placeholder="content" {...field}/>
                                        {fieldState.invalid && (
                                            <FieldError errors={[fieldState.error]}/>
                                        )}
                                    </Field>
                                )}/>
                        </FieldGroup>
                        <FieldGroup>
                            <Controller
                                name="image"
                                control={form.control}
                                render={({field, fieldState}) => (
                                    <Field>
                                        <FieldLabel>Image</FieldLabel>
                                        <Input 
                                            type="file" 
                                            aria-invalid={fieldState.invalid} 
                                            className="py-4" 
                                            placeholder="Image"
                                            accept="image/*"
                                            onChange={(event) => {
                                                const file = event.target.files?.[0]
                                                field.onChange(file)
                                            }}/>
                                        {fieldState.invalid && (
                                            <FieldError errors={[fieldState.error]}/>
                                        )}
                                    </Field>
                                )}/>
                        </FieldGroup>
                        <Button type="submit" className={`${buttonVariants({variant: "default"})} w-full py-5 cursor-pointer`} disabled={isPending}>
                            {isPending ? (
                                <>
                                    <Loader className="size-4 animate-spin"/>
                                    <span>Loading...</span>
                                </>
                            ) : <span>Buat</span>}
                        </Button>
                    </form>
                </CardContent>
            </Card>
        </div>
    )
}