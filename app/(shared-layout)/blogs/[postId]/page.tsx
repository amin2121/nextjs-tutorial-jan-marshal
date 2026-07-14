import { buttonVariants } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import CommentSection from "@/components/web/Commentsection";
import { api } from "@/convex/_generated/api";
import { Id } from "@/convex/_generated/dataModel";
import { fetchQuery, preloadQuery } from "convex/nextjs";
import { formatDateId } from "@/lib/format-date";
import { ArrowLeft } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { PostPresence } from "@/components/web/PostPresence";
import { Activity, Suspense } from "react";
import { getToken } from "@/lib/auth-server";
import { cacheLife, cacheTag } from "next/cache";
import { connection } from "next/server";

interface PostIdRouteProps {
    params: Promise<{ postId: string }>
}

const STATIC_PARAMS_PLACEHOLDER = "__placeholder__";

export async function generateStaticParams() {
    const posts = await getPostParams()

    if (posts.length === 0) {
        return [{ postId: STATIC_PARAMS_PLACEHOLDER }]
    }

    return posts.map((post) => ({
        postId: post._id,
    }))
}

export async function generateMetadata({params} : PostIdRouteProps) : Promise<Metadata> {
    const { postId } = await params;

    if (postId === STATIC_PARAMS_PLACEHOLDER) {
        return {
            title: 'Judul Blog tidak ditemukan'
        }
    }

    const post = await getPost(postId)
    if(!post) {
        return {
            title: 'Judul Blog tidak ditemukan'
        }
    }

    return {
        title: post.title,
        description: post.content,
        category: "Blogs",
        authors: [{name: "Mohammad Amin", url: "https://mohammadmin.com"}],
        robots: "index, follow",
    }
}

export default async function BlogDetailPage({params} : PostIdRouteProps) {
    const { postId } = await params;

    if (postId === STATIC_PARAMS_PLACEHOLDER || /\.[a-z0-9]+$/i.test(postId)) {
        notFound();
    }

    return (
        <BlogPostDetail
            postId={postId}
            presence={
                <Suspense key="post-presence" fallback={null}>
                    <PostPresenceLoader postId={postId}/>
                </Suspense>
            }
            comments={
                <Suspense key="post-comments" fallback={null}>
                    <CommentSectionLoader postId={postId}/>
                </Suspense>
            }
        />
    )
}

async function BlogPostDetail({
    postId,
    presence,
    comments,
}: {
    postId: string,
    presence: React.ReactNode,
    comments: React.ReactNode,
}) {
    "use cache";

    cacheLife("hours");
    cacheTag("blog", `post-${postId}`);

    const post = await getPost(postId)

    if(!post) {
        return <div>
            <h1 className="text-6xl font-extrabold text-red-500 py-20">Tidak ada post ditemukan</h1>
        </div>
    }

    return (
        <>
            <div className="max-w-3xl mx-auto py-8 px-4 animate-in fade-in duration-500 relative">
                <Link className={buttonVariants({variant: 'ghost'})} href="/blogs">
                    <ArrowLeft className="size-4"/>
                    Kembali ke Halaman Awal
                </Link>

                <div className="relative w-full h-[400px] mb-8 rounder-xl overflow-hidden shadow-sm mt-3">
                    <Image 
                        src={post.imageUrl ?? "https://cdn.pixabay.com/photo/2026/05/12/07/25/whitetopaz-art-deco-10275024_1280.jpg"} 
                        alt={post.title} 
                        fill 
                        className="object-cover hover:scale-105 transition-transform duration-500"/>
                </div>

                <div className="space-y-4 flex flex-col">
                    <h1 className="text-4xl font-bold tracking-tight text-foreground">
                        {post.title}
                    </h1>
                    <div className="flex gap-4 items-center">
                        <p className="text-sm text-muted-foreground">Diposting Tanggal : {formatDateId(post._creationTime)}</p>
                        {presence}
                    </div>
                </div>
                <Separator className="my-6"/>
                <p className="text-lg leading-relaxed text-foreground/90 whitespace-pre-wrap">
                    {post.content}
                </p>
                <Separator className="my-6"/>
                {comments}
            </div>
        </>
    )
}

async function PostPresenceLoader({postId}: {postId: string}) {
    const token = await getToken()

    if(!token) {
        return null
    }

    const userId = await fetchQuery(api.presence.getUserId, {}, {token})

    if(!userId) {
        return null
    }

    return (
        <Activity mode="visible">
            <PostPresence roomId={postId as Id<"posts">} userId={userId}/>
        </Activity>
    )
}

async function CommentSectionLoader({postId}: {postId: string}) {
    await connection()

    const preloadComments = await preloadQuery(api.comments.getCommentsByPostId, {postId: postId as Id<"posts">})

    return <CommentSection preloadedComments={preloadComments}/>
}

async function getPostParams() {
    "use cache";

    cacheLife("hours");
    cacheTag("blog");

    return await fetchQuery(api.posts.getPosts)
}

async function getPost(postId: string) {
    "use cache";

    cacheLife("hours");
    cacheTag("blog", `post-${postId}`);

    try {
        return await fetchQuery(api.posts.getPostById, {postId: postId as Id<"posts">})
    } catch (error) {
        if (error instanceof Error && error.message.includes("Value does not match validator")) {
            notFound();
        }

        throw error;
    }
}
