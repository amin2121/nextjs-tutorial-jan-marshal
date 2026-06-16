import { query, mutation } from "./_generated/server";
import {ConvexError, v} from "convex/values"
import { authComponent } from "./auth";

export const get = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("posts").collect();
  },
});

export const createPost = mutation({
    args: {title: v.string(), content: v.string(), imageStorageId: v.id("_storage")},
    handler: async(ctx, args) => {
        const user = await authComponent.safeGetAuthUser(ctx)

        if(!user) {
            throw new ConvexError("Not Authenticated")
        }

        const postArticle = await ctx.db.insert("posts", {
            title: args.title,
            content: args.content,
            authorId: user._id,
            imageStorageId: args.imageStorageId
        })

        return postArticle
    }
})

export const getPosts = query({
    args: {},
    handler: async(ctx) => {
        const posts = ctx.db.query("posts").order('desc').collect()

        return await Promise.all((await posts).map(async (post) => {
            const resolvedImageUrl = 
                post.imageStorageId !== undefined
                    ? await ctx.storage.getUrl(post.imageStorageId)
                    : null

            return {
                ...post,
                imageUrl: resolvedImageUrl
            }
        }))
    }
})

export const generateImageUploadUrl = mutation({
    args: {},
    handler: async (ctx) => {
        const user = await authComponent.safeGetAuthUser(ctx)

        if(!user) {
            throw new ConvexError("Not Authenticated")
        }

        return await ctx.storage.generateUploadUrl()
    }
})