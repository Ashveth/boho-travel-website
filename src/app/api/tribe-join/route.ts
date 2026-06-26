import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function POST(request: Request) {
  try {
    const { name, email, tribe } = await request.json();

    if (!name || !email || !tribe) {
      return NextResponse.json(
        { success: false, error: "Missing required fields" },
        { status: 400 }
      );
    }

    const submission = {
      name,
      email,
      tribe,
      timestamp: new Date().toISOString(),
    };

    // Save submission to submissions.json file in the project root
    const filePath = path.join(process.cwd(), "submissions.json");
    
    let submissions = [];
    if (fs.existsSync(filePath)) {
      const fileData = fs.readFileSync(filePath, "utf-8");
      try {
        submissions = JSON.parse(fileData || "[]");
      } catch (e) {
        submissions = [];
      }
    }

    submissions.push(submission);
    fs.writeFileSync(filePath, JSON.stringify(submissions, null, 2), "utf-8");

    return NextResponse.json({
      success: true,
      message: "Spot claimed successfully in the wild!",
      data: submission,
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Internal server error" },
      { status: 500 }
    );
  }
}
