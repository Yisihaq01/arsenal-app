import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";

import { db } from "@/db/client";
import { pushSubscriptions } from "@/db/schema";

type UnsubscribeBody = {
  endpoint: string;
};

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as UnsubscribeBody;

    if (!body.endpoint) {
      return NextResponse.json(
        {
          error: "Endpoint is required",
        },
        {
          status: 400,
        }
      );
    }

    await db
      .delete(pushSubscriptions)
      .where(
        eq(
          pushSubscriptions.endpoint,
          body.endpoint
        )
      );

    return NextResponse.json({
      success: true,
    });
  } catch (error) {
    console.error(
      "Failed to remove push subscription:",
      error
    );

    return NextResponse.json(
      {
        error: "Unable to remove push subscription",
      },
      {
        status: 500,
      }
    );
  }
}