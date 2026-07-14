"use client"

import Link from "next/link";
import { Button, buttonVariants } from "@/components/ui/button";
import { ThemeToggle } from "./theme-toggle";
import { useConvexAuth } from "convex/react";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { SearchInput } from "./SearchInput";

export default function Navbar() {
    const { isLoading, isAuthenticated } = useConvexAuth();
    const router = useRouter()

    return (
        <div className="w-full py-5 flex items-center justify-between">
            <div className="flex items-center gap-8">
                <div className="flex justify-center gap-8">
                    <Link href="/">
                        <h1 className="text-2xl font-bold">My<span className="text-green-500">App</span></h1>
                    </Link>
                </div>

                <div className="flex items-center gap-2">
                    <Link className={buttonVariants({variant: 'ghost'})} href="/">Home</Link>
                    <Link className={buttonVariants({variant: 'ghost'})} href="/blogs">Blog</Link>
                    <Link className={buttonVariants({variant: 'ghost'})} href="/create">Create</Link>
                </div>
            </div>

            <div className="flex items-center gap-2">
                <div className="hidden md:block mr-2">
                    <SearchInput/>
                </div>
            {isLoading ? null : isAuthenticated ? (
                <Button onClick={() => authClient.signOut({
                    fetchOptions: {
                        onSuccess: () => {
                            toast.success('Logout berhasil')
                            router.push('/')
                        },
                        onError: (err) => {
                            toast.error(err.error.message)
                        }
                    }
                })}>Logout</Button>
            ) : (
                <>
                    <Link className={`${buttonVariants()} text-lg`} href="/auth/login">Login</Link>
                    <Link className={`${buttonVariants({variant: 'outline'})} text-lg`} href="/auth/register">Register</Link>
                </>
            )}
            </div>
        </div>
    )
}