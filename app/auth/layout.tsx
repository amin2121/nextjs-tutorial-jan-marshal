import { buttonVariants } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function AuthLayout({children} : {children: React.ReactNode}) {
    return (
        <div className="min-h-screen flex items-center justify-content">
            <div className="absolute top-5 left-5">
                <Link href="/" className={buttonVariants({variant:"secondary"})}>
                    <ArrowLeft className="size-4"/>
                    Kembali
                </Link>
            </div>
            <div className="w-full max-w-md mx-auto">
                {children}
            </div>
        </div>
    )
}