import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

type ContactSubmission = {
  name: string;
  email: string;
  phone: string;
  company: string;
  designation?: string;
  teamSize: string;
  interest: string;
  message?: string;
  submittedAt: string;
  id: string;
};

// File-based storage (replace with a real DB in production)
const DATA_FILE = path.join(process.cwd(), "data", "leads.json");

function ensureDataDir() {
  const dir = path.dirname(DATA_FILE);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, JSON.stringify([], null, 2));
  }
}

function readLeads(): ContactSubmission[] {
  try {
    ensureDataDir();
    const content = fs.readFileSync(DATA_FILE, "utf-8");
    return JSON.parse(content);
  } catch {
    return [];
  }
}

function saveLeads(leads: ContactSubmission[]) {
  ensureDataDir();
  fs.writeFileSync(DATA_FILE, JSON.stringify(leads, null, 2));
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, phone, company, designation, teamSize, interest, message } = body;

    // Validation
    if (!name || !email || !phone || !company || !teamSize || !interest) {
      return NextResponse.json(
        { error: "Required fields are missing" },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Invalid email address" },
        { status: 400 }
      );
    }

    // Create lead record
    const newLead: ContactSubmission = {
      id: `lead_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      name: name.trim(),
      email: email.trim().toLowerCase(),
      phone: phone.trim(),
      company: company.trim(),
      designation: designation?.trim(),
      teamSize,
      interest,
      message: message?.trim(),
      submittedAt: new Date().toISOString(),
    };

    // Save to file
    const leads = readLeads();
    leads.push(newLead);
    saveLeads(leads);

    console.log("New lead captured:", newLead);

    return NextResponse.json(
      {
        success: true,
        message: "Thank you! We'll get back to you within 24 hours.",
        leadId: newLead.id,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error processing contact form:", error);
    return NextResponse.json(
      { error: "Internal server error. Please try again." },
      { status: 500 }
    );
  }
}

// GET - Retrieve all leads (in a real app, this would be admin-protected)
export async function GET() {
  try {
    const leads = readLeads();
    return NextResponse.json({
      total: leads.length,
      leads: leads.sort(
        (a, b) =>
          new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime()
      ),
    });
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch leads" }, { status: 500 });
  }
}
