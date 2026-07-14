"use client"

import { Loader, MessageSquare } from "lucide-react"
import { Card, CardContent, CardHeader } from "../ui/card"
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { commentSchema } from "@/app/schemas/comment"
import { useParams } from "next/navigation";
import { Id } from "@/convex/_generated/dataModel";
import { FieldGroup, Field, FieldLabel, FieldError } from "@/components/ui/field";
import { Textarea } from "../ui/textarea";
import { Button } from "@base-ui/react/button";
import { buttonVariants } from "../ui/button";
import { useTransition } from "react";
import z from "zod";
import { Preloaded, useMutation, usePreloadedQuery, useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { toast } from "sonner";
import { formatDateId } from "@/lib/format-date";

export default function CommentSection(props: {preloadedComments: Preloaded<typeof api.comments.getCommentsByPostId>}) {
    const params = useParams<{postId: string}>()
    const postId = params.postId as Id<"posts">
    const comments = usePreloadedQuery(props.preloadedComments)
    const createComment = useMutation(api.comments.createComment)
    const [isPending, startTransition] = useTransition()

    const form = useForm({
        resolver: zodResolver(commentSchema),
        defaultValues: {
            body: "",
            postId
        }
    })

    async function onSubmit(data: z.infer<typeof commentSchema>) {
        startTransition(async () => {
            try {
                await createComment(data)
                toast.success("Berhasil membuat komentar")
                form.reset()
            } catch {
                toast.error("Gagal membuat komentar")
            }
        })
    }

    return (
        <Card>
            <CardHeader className="flex flex-row items-center gap-2 border-b">
                <MessageSquare className="w-4 h-4" />
                <h2 className="text-xl font-bold">{comments?.length ?? 0} Komentar</h2>
            </CardHeader>
            <CardContent>
                <form className="flex flex-col gap-2" onSubmit={form.handleSubmit(onSubmit)}>
                    <FieldGroup>
                        <Controller
                            name="body"
                            control={form.control}
                            render={({field, fieldState}) => (
                                <Field>
                                    <FieldLabel>Content</FieldLabel>
                                    <Textarea aria-invalid={fieldState.invalid} className="" placeholder="body" {...field}/>
                                    {fieldState.invalid && (
                                        <FieldError errors={[fieldState.error]}/>
                                    )}
                                </Field>
                            )}/>
                    </FieldGroup>
                    <Button type="submit" className={`${buttonVariants({variant: "default"})} w-40 py-5 cursor-pointer`} disabled={isPending}>
                        {isPending ? (
                            <>
                                <Loader className="size-4 animate-spin"/>
                                <span>Loading...</span>
                            </>
                        ) : <span>Buat</span>}
                    </Button>
                </form>
                <div className="mt-6 space-y-4">
                    {comments?.map((comment) => (
                        <div key={comment._id} className="rounded-md border p-3">
                            <div className="flex items-center justify-between gap-3">
                                <p className="font-medium text-lg p-0">{comment.authorName}</p>
                                <p className="text-xs text-muted-foreground">
                                    {formatDateId(comment._creationTime)}
                                </p>
                            </div>
                            <p className="mt-2 text-sm text-muted-foreground whitespace-pre-wrap">{comment.body}</p>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    )
}
