import { Suspense } from "react"

interface DetailBlogProps {
    params: Promise<{
        blogId: string
    }>
}

export default function DetailBlog({params} : DetailBlogProps) {
    return (
        <Suspense fallback={null}>
            <DetailBlogContent params={params}/>
        </Suspense>
    )
}

async function DetailBlogContent({params} : DetailBlogProps) {
    const {blogId} = await params

    return (
        <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
            <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
                <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
                    Detail Blog Page {blogId}
                </h1>
            </main>
        </div>
    )
} 
