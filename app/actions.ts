"use server";

import { api } from "@/convex/_generated/api";
import { Id } from "@/convex/_generated/dataModel";
import { fetchMutation } from "convex/nextjs";
import { redirect } from "next/navigation";
import { getAuthToken } from "./auth";
import { revalidatePath, revalidateTag, updateTag } from "next/cache";

export async function createBlogActions(values: {
  title: string;
  content: string;
  imageStorageId: string;
}) {
  try {
    const token = await getAuthToken();

    await fetchMutation(
      api.posts.createPost,
      {
        title: values.title,
        content: values.content,
        imageStorageId: values.imageStorageId as Id<"_storage">,
      },
      { token },
    );
  } catch {
    return {
      error: "Failed to create post",
    };
  }

  // revalidatePath("/blogs");
  updateTag('blog')
  redirect("/blogs");
}
