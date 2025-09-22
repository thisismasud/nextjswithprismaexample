import { db } from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { title, description, type, content } = await req.json(); //data will come from frontend
    if (!title) return new NextResponse("Title is required", { status: 400 });
    if (!type) return new NextResponse("Type is required", { status: 400 });
    if (!content)
      return new NextResponse("Content is required", { status: 400 });

    const pin = await db.pin.create({
      //payload
      data: {
        title,
        description,
        type,
        content,
      },
    });

    return NextResponse.json(pin, { status: 201 });
  } catch (err) {
    console.error("Error occurred creating pin:", err);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}
