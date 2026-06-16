import "server-only";

import { getToken } from "@/lib/auth-server";

export async function getAuthToken() {
    return (await getToken()) ?? undefined;
}
