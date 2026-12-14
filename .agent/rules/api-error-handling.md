---
trigger: always_on
description: Standardize server-side error handling, prevent MongoDB error leakage, and enforce consistent API and Server Action response shapes.
---

# API & Server Action Error Handling

Ensure robust, secure, and predictable server-to-client communication across all Next.js Route Handlers (`app/api/**/route.ts`) and Server Actions (`actions/**/*.ts`).

## Rules
1. **Never Leak Raw Database Errors**: Never return raw MongoDB or third-party provider error objects/strings to the client. Log them on the server and return a sanitized, user-friendly message.
2. **Standardized Response Shape**: All Server Actions must return a predictable object shape: `{ success: boolean; data?: T; error?: string; }`.
3. **Graceful Try/Catch**: Every database operation or external API call inside a Server Action or Route Handler MUST be wrapped in a `try/catch` block.
4. **Appropriate HTTP Codes**: Next.js Route Handlers (`app/api/**/route.ts`) must return accurate HTTP status codes (e.g., 400 for validation failure, 401/403 for auth issues, 500 for server errors).

## Examples

### Before (Insecure and Unpredictable)
```ts
"use server";
import { getDatabase } from "@/lib/db";

export async function createUser(data: unknown) {
  // BAD: No try/catch, leaks raw MongoDB errors directly to client
  const db = await getDatabase();
  const result = await db.collection("users").insertOne(data as Record<string, unknown>);
  return result;
}
```

### After (Standardized and Secure)
```ts
"use server";
import { getDatabase } from "@/lib/db";
import { z } from "zod";

const UserSchema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
});

type ActionResponse<T> = {
  success: boolean;
  data?: T;
  error?: string;
};

export async function createUser(
  payload: unknown
): Promise<ActionResponse<{ id: string }>> {
  try {
    // 1. Validate payload
    const parsed = UserSchema.safeParse(payload);
    if (!parsed.success) {
      return { success: false, error: "Invalid user data provided." };
    }

    // 2. Perform DB operation
    const db = await getDatabase();
    const result = await db.collection("users").insertOne(parsed.data);

    // 3. Return success shape
    return { success: true, data: { id: result.insertedId.toString() } };
  } catch (error) {
    // 4. Secure logging and sanitized error return
    console.error("[CREATE_USER_ERROR]", error);
    return {
      success: false,
      error: "Failed to create user. Please try again later.",
    };
  }
}
```
