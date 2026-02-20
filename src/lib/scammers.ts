import { Scammer, SearchParams } from "./types";

const ITEMS_PER_PAGE = 20;

// Demo data used when Google Sheets is not configured
const DEMO_SCAMMERS: Scammer[] = [
  {
    id: "1",
    name: "John Smith",
    nickname: "The Ghost",
    phone: "+1-555-0100",
    email: "jsmith@fakecorp.com",
    address: "123 Fake Street, Lagos",
    country: "Nigeria",
    company: "FakeCorp Trading Ltd",
    description: "Operates fraudulent import/export schemes targeting small businesses. Known for accepting payment and never delivering goods. Multiple reports from US and European importers.",
    numberOfReports: 12,
    photoUrl: "",
  },
  {
    id: "2",
    name: "Maria Chen",
    nickname: "Queen Bee",
    phone: "+86-555-0200",
    email: "maria@shadowtrade.cn",
    address: "456 Commerce Road, Guangzhou",
    country: "China",
    company: "Shadow Trade International",
    description: "Sends counterfeit goods that do not match samples provided. Uses fake certifications and quality documents. Operates under multiple company names.",
    numberOfReports: 8,
    photoUrl: "",
  },
  {
    id: "3",
    name: "Ahmed Al-Rashid",
    nickname: "The Broker",
    phone: "+971-555-0300",
    email: "ahmed@dubaitraders.ae",
    address: "789 Trade Center, Dubai",
    country: "UAE",
    company: "FakeCorp Trading Ltd",
    description: "Acts as middleman broker who collects advance payments and disappears. Connected to several shell companies across the Middle East.",
    numberOfReports: 15,
    photoUrl: "",
  },
  {
    id: "4",
    name: "Viktor Petrov",
    nickname: "Ice Man",
    phone: "+7-555-0400",
    email: "vpetrov@northtrade.ru",
    address: "321 Industrial Blvd, Moscow",
    country: "Russia",
    company: "NorthTrade Logistics",
    description: "Provides fake shipping documents and customs clearances. Goods are often seized at port due to fraudulent paperwork.",
    numberOfReports: 6,
    photoUrl: "",
  },
  {
    id: "5",
    name: "Isabella Rodriguez",
    nickname: "La Patrona",
    phone: "+52-555-0500",
    email: "isabella@mextrade.com",
    address: "567 Export Avenue, Mexico City",
    country: "Mexico",
    company: "MexTrade Solutions",
    description: "Runs advance fee fraud schemes, requiring multiple upfront payments for goods that are never shipped. Uses forged bank guarantees.",
    numberOfReports: 9,
    photoUrl: "",
  },
  {
    id: "6",
    name: "David Okafor",
    nickname: "Big D",
    phone: "+234-555-0600",
    email: "david@westafricaexports.ng",
    address: "890 Port Road, Lagos",
    country: "Nigeria",
    company: "West Africa Exports Co",
    description: "Poses as a legitimate commodity trader. Provides fake warehouse receipts and inspection certificates. Multiple victims across Europe and Asia.",
    numberOfReports: 11,
    photoUrl: "",
  },
];

function isGoogleSheetsConfigured(): boolean {
  return !!(
    process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL &&
    process.env.GOOGLE_PRIVATE_KEY &&
    process.env.GOOGLE_SHEET_ID
  );
}

function rowToScammer(row: string[], index: number): Scammer {
  return {
    id: String(index + 2),
    name: row[0] || "",
    nickname: row[1] || "",
    phone: row[2] || "",
    email: row[3] || "",
    address: row[4] || "",
    country: row[5] || "",
    company: row[6] || "",
    description: row[7] || "",
    numberOfReports: parseInt(row[8] || "0", 10),
    photoUrl: row[9] || "",
  };
}

export async function getAllScammers(): Promise<Scammer[]> {
  if (!isGoogleSheetsConfigured()) {
    return DEMO_SCAMMERS;
  }

  const { getSheetData } = await import("./google-sheets");
  const sheetName = process.env.SCAMMER_SHEET_NAME || "Scammers";
  const rows = await getSheetData(`${sheetName}!A2:J`);
  return rows.map((row, index) => rowToScammer(row, index));
}

export async function getScammerById(id: string): Promise<Scammer | null> {
  const scammers = await getAllScammers();
  return scammers.find((s) => s.id === id) || null;
}

export async function searchScammers(params: SearchParams): Promise<{
  scammers: Scammer[];
  total: number;
  totalPages: number;
  countries: string[];
}> {
  let scammers = await getAllScammers();

  const countries = [
    ...new Set(scammers.map((s) => s.country).filter(Boolean)),
  ].sort();

  if (params.query) {
    const q = params.query.toLowerCase();
    scammers = scammers.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.nickname.toLowerCase().includes(q) ||
        s.company.toLowerCase().includes(q) ||
        s.email.toLowerCase().includes(q) ||
        s.country.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q)
    );
  }

  if (params.country) {
    scammers = scammers.filter(
      (s) => s.country.toLowerCase() === params.country!.toLowerCase()
    );
  }

  if (params.sort) {
    const order = params.order === "desc" ? -1 : 1;
    scammers.sort((a, b) => {
      const aVal = a[params.sort as keyof Scammer];
      const bVal = b[params.sort as keyof Scammer];
      if (typeof aVal === "number" && typeof bVal === "number") {
        return (aVal - bVal) * order;
      }
      return String(aVal).localeCompare(String(bVal)) * order;
    });
  }

  const total = scammers.length;
  const page = parseInt(params.page || "1", 10);
  const totalPages = Math.ceil(total / ITEMS_PER_PAGE) || 1;
  const start = (page - 1) * ITEMS_PER_PAGE;
  scammers = scammers.slice(start, start + ITEMS_PER_PAGE);

  return { scammers, total, totalPages, countries };
}

export async function getScammerStats(): Promise<{
  totalScammers: number;
  totalReports: number;
  countriesAffected: number;
}> {
  const scammers = await getAllScammers();
  return {
    totalScammers: scammers.length,
    totalReports: scammers.reduce((sum, s) => sum + s.numberOfReports, 0),
    countriesAffected: new Set(
      scammers.map((s) => s.country).filter(Boolean)
    ).size,
  };
}
