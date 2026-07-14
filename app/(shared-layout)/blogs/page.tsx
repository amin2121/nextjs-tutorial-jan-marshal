import { buttonVariants } from "@/components/ui/button"
import { Card, CardContent, CardTitle } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { api } from "@/convex/_generated/api"
import { fetchQuery } from "convex/nextjs"
import { Metadata } from "next"
import { cacheLife, cacheTag } from "next/cache"
import Image from "next/image"
import Link from "next/link"
import { Suspense } from "react"

// export const dynamic = "force-static"
// export const revalidate = 30

export const metadata : Metadata = {
    title: "Blog | Next JS Convex",
    description: "Blog kami berisi berbagai macam informasi, trend yang terbaru kami sajikan untuk anda",
    category: "Blogs",
    authors: [{name: "Mohammad Amin", url: "https://mohammadmin.com"}],
    robots: "index, follow",
}

export default async function BlogPage() {
    // await connection()

    return (
        <div className="py-12">
            <div className="text-center mb-6">
                <h1 className="text-2xl sm:text-4xl tracking-tight font-bold">Blog Kami</h1>
                <p className="pt-4 max-w-2xl mx-auto text-xl text-muted-foreground">berbagai macam informasi, trend yang terbaru kami sajikan untuk anda</p>
            </div>

            <Suspense fallback={<LoadingBlogUI/>}>
                <BlogList/>            
            </Suspense>
        </div>
    )
}

function LoadingBlogUI() {
    return (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[...Array(6)].map((_, i) => (
                <div className="flex flex-col space-y-3" key={i}>
                    <Skeleton className="h-48 w-full rounded-xl"/>
                    <div className="space-y-2 flex flex-col">
                        <Skeleton className="h-6 w-3/4"/>
                        <Skeleton className="h-4 w-full"/>
                        <Skeleton className="h-4 w-2/3"/>
                    </div>
                </div>
            ))}
        </div>
    )
}

async function BlogList() {
    "use cache"
    cacheLife("hours")
    cacheTag("blog")
    // await new Promise((resolve) => setTimeout(resolve, 5000))
    const data = await fetchQuery(api.posts.getPosts)

    return (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {data?.map((post) => (
                <Card key={post._id} className="py-0 pb-4">
                    <div className="h-60 w-full overflow-hidden relative">
                        <Image alt="gambar-blog" src={post?.imageUrl ?? "https://cdn.pixabay.com/photo/2026/05/12/07/25/whitetopaz-art-deco-10275024_1280.jpg"} fill className="object-cover object-center rounded-t-lg"/>
                    </div>
                    <CardContent>
                        <CardTitle>{post?.title}</CardTitle>
                        <p className="text-sm text-muted-foreground line-clamp-3 mb-3">{post?.content}</p>
                        <Link href={`/blogs/${post._id}`} className={buttonVariants({variant: 'default'})}>Lihat Selengkapnya</Link>
                    </CardContent>
                </Card>
            ))}
        </div>   
    )
}
