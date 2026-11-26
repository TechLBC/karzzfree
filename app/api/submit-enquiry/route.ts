import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const data = await request.json();
    const googleScriptUrl = process.env.GOOGLE_SCRIPT_URL;

    if (!googleScriptUrl) {
      return NextResponse.json(
        { success: false, message: "Google Script URL is not configured." },
        { status: 500 }
      );
    }

    const response = await fetch(googleScriptUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
      redirect: "follow",
    });

    const resultText = await response.text();

    if (!response.ok) {
      throw new Error("Google Apps Script request failed");
    }

    // Apps Script should return JSON containing success: true
    let googleResult;

    try {
      googleResult = JSON.parse(resultText);
    } catch {
      throw new Error("Invalid response received from Google Sheets");
    }

    if (!googleResult.success) {
      throw new Error(
        googleResult.message || "Google Sheets submission failed"
      );
    }

    return NextResponse.json({
      success: true,
      message: "Enquiry submitted successfully!",
    });
  } catch (error) {
    console.error("Enquiry submission error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to submit your enquiry. Please try again.",
      },
      { status: 500 }
    );
  }
}