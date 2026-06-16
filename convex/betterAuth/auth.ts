import type { GenericCtx } from "@convex-dev/better-auth";
import type { DataModel } from "../_generated/dataModel";
import { createAuth } from "../auth";

// Static Better Auth instance used by the Better Auth CLI for schema generation.
export const auth = createAuth({} as GenericCtx<DataModel>);
