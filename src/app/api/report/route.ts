import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { type, ...data } = body;
    const timestamp = new Date().toISOString();

    // Check if Google Sheets is configured
    const isConfigured = !!(
      process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL &&
      process.env.GOOGLE_PRIVATE_KEY &&
      process.env.GOOGLE_SHEET_ID
    );

    if (!isConfigured) {
      // In demo mode, just log and return success
      console.log(`[DEMO] ${type} submission:`, { ...data, timestamp });
      return NextResponse.json({ success: true, demo: true });
    }

    const { appendSheetData } = await import("@/lib/google-sheets");

    if (type === "report") {
      const reportSheet = process.env.REPORT_SHEET_NAME || "Reports";
      await appendSheetData(`${reportSheet}!A:H`, [
        [
          data.scammerName || "",
          data.scammerCompany || "",
          data.scammerCountry || "",
          data.description || "",
          data.evidence || "",
          data.reporterEmail || "",
          timestamp,
          "Pending Review",
        ],
      ]);
    } else if (type === "contact") {
      const contactSheet = process.env.CONTACT_SHEET_NAME || "Contacts";
      await appendSheetData(`${contactSheet}!A:F`, [
        [
          data.name || "",
          data.email || "",
          data.subject || "",
          data.message || "",
          timestamp,
          "Unread",
        ],
      ]);
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Report submission error:", error);
    return NextResponse.json(
      { error: "Failed to submit report" },
      { status: 500 }
    );
  }
}
