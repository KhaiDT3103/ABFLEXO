import { NextResponse } from "next/server";
import db from "@/lib/db";

export async function GET() {
    try {
        const [rows] = await db.query("SELECT 1 AS test");

        return NextResponse.json({
            success: true,
            data: rows,
        });
    } catch (error) {
        console.log(error);

        return NextResponse.json({
            success: false,
            message: "Database connection failed",
        });
    }
}