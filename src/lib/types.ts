export interface Scammer {
  id: string;
  name: string;
  nickname: string;
  phone: string;
  email: string;
  address: string;
  country: string;
  company: string;
  description: string;
  numberOfReports: number;
  photoUrl: string;
}

export interface ReportSubmission {
  scammerName: string;
  scammerCompany: string;
  scammerCountry: string;
  description: string;
  reporterEmail: string;
  evidence: string;
}

export interface ContactSubmission {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface SearchParams {
  query?: string;
  country?: string;
  sort?: string;
  order?: "asc" | "desc";
  page?: string;
}
