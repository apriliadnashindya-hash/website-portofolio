export const SHEET_ID = "1aOSVJ1SFjmC6wXAb54ssLqAm0BAU922GTF4EiRpH8sM";

export const SHEET_NAMES = [
  "site_settings",
  "profile",
  "navigation",
  "services",
  "projects",
  "experience",
  "education",
  "skills",
  "publications",
  "awards",
  "certifications",
  "social_links",
  "contact_items",
] as const;

export type SheetName = (typeof SHEET_NAMES)[number];
export type SheetRow = Record<string, string>;
export type PortfolioData = Record<SheetName, SheetRow[]>;

const isPublished = (value: string | undefined) =>
  value === undefined || value === "" || value.toLowerCase() === "true";

const hasIdentity = (row: SheetRow) => Boolean(row.id || row.key);

const sortRows = (rows: SheetRow[]) =>
  [...rows].sort(
    (a, b) => Number(a.sort_order || 999) - Number(b.sort_order || 999),
  );

function parseCsv(input: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let quoted = false;

  for (let index = 0; index < input.length; index += 1) {
    const character = input[index];
    const next = input[index + 1];

    if (character === '"') {
      if (quoted && next === '"') {
        field += '"';
        index += 1;
      } else {
        quoted = !quoted;
      }
      continue;
    }

    if (character === "," && !quoted) {
      row.push(field);
      field = "";
      continue;
    }

    if ((character === "\n" || character === "\r") && !quoted) {
      if (character === "\r" && next === "\n") index += 1;
      row.push(field);
      if (row.some((cell) => cell.trim() !== "")) rows.push(row);
      row = [];
      field = "";
      continue;
    }

    field += character;
  }

  if (field.length || row.length) {
    row.push(field);
    if (row.some((cell) => cell.trim() !== "")) rows.push(row);
  }

  return rows;
}

function csvToRows(input: string): SheetRow[] {
  const matrix = parseCsv(input);
  const headers = (matrix[0] || []).map((header) => header.trim());

  return matrix.slice(1).map((cells) => {
    const record: SheetRow = {};
    headers.forEach((header, index) => {
      if (header) record[header] = (cells[index] || "").trim();
    });
    return record;
  });
}

async function fetchSheet(name: SheetName): Promise<SheetRow[]> {
  const endpoint = new URL(
    `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq`,
  );
  endpoint.searchParams.set("tqx", "out:csv");
  endpoint.searchParams.set("headers", "1");
  endpoint.searchParams.set("sheet", name);

  const response = await fetch(endpoint, { cache: "no-store" });
  if (!response.ok) throw new Error(`Unable to load ${name}`);

  const rows = csvToRows(await response.text()).filter(hasIdentity);
  return name === "site_settings"
    ? rows
    : sortRows(rows.filter((row) => isPublished(row.published)));
}

export async function fetchLivePortfolioData(): Promise<PortfolioData> {
  const results = await Promise.allSettled(
    SHEET_NAMES.map(async (name) => [name, await fetchSheet(name)] as const),
  );

  const nextData = { ...fallbackData };
  let successfulSheets = 0;
  results.forEach((result) => {
    if (result.status === "fulfilled" && result.value[1].length > 0) {
      nextData[result.value[0]] = result.value[1];
      successfulSheets += 1;
    }
  });

  if (successfulSheets === 0) {
    throw new Error("Google Sheets portfolio data is unavailable");
  }

  return nextData;
}

export const fallbackData: PortfolioData = {
  site_settings: [
    { key: "site_title", value: "Apriliadna Shindya Salasa — Statistics & Data Portfolio" },
    {
      key: "site_description",
      value: "Statistics graduate and data analyst portfolio: data processing, statistical analysis, and data visualization.",
    },
    { key: "site_language", value: "en" },
    { key: "copyright_text", value: "© 2026 Apriliadna Shindya Salasa." },
    { key: "footer_quote", value: "Turning data into meaningful insights." },
    { key: "footer_quote_author", value: "Apriliadna Shindya Salasa" },
    { key: "show_experience", value: "TRUE" },
    { key: "show_publications", value: "FALSE" },
    { key: "show_awards", value: "TRUE" },
    { key: "show_certifications", value: "TRUE" },
    { key: "default_projects_limit", value: "6" },
  ],
  profile: [
    {
      id: "prof_01",
      full_name: "Apriliadna Shindya Salasa",
      short_name: "Aprilia",
      eyebrow: "Statistics & Data Enthusiast",
      headline: "Statistics Graduate & Data Analyst",
      rotating_titles:
        "Data Analyst | Statistician | Data Visualization Specialist | Human Capital Analytics",
      summary:
        "Statistics graduate from Universitas Sebelas Maret with internship experience at PT Bank Rakyat Indonesia (Persero) Tbk. Strong analytical, problem-solving, and data management skills, with proficiency in data processing, statistical analysis, and data visualization. Highly detail-oriented, adaptable, and capable of working both independently and collaboratively to transform data into meaningful insights and support data-driven decision making.",
      location: "Indonesia",
      email: "apriliadnashindya@gmail.com",
      photo_url: "/images/profile.jpg",
      resume_url: "",
      availability_text: "Open to Opportunities",
      primary_cta_label: "View Projects",
      primary_cta_url: "#projects",
      secondary_cta_label: "Contact Me",
      secondary_cta_url: "#contact",
      published: "TRUE",
    },
  ],
  navigation: [
    { id: "nav_1", label: "Expertise", section_id: "services", sort_order: "1", published: "TRUE" },
    { id: "nav_2", label: "Projects", section_id: "projects", sort_order: "2", published: "TRUE" },
    { id: "nav_3", label: "Experience", section_id: "experience", sort_order: "3", published: "TRUE" },
    { id: "nav_4", label: "Education", section_id: "education", sort_order: "4", published: "TRUE" },
    { id: "nav_5", label: "Skills", section_id: "skills", sort_order: "5", published: "TRUE" },
    { id: "nav_6", label: "Contact", section_id: "contact", sort_order: "6", published: "TRUE" },
  ],
  services: [
    {
      id: "srv_1",
      title: "Statistical Analysis",
      icon_key: "chart-bar",
      short_description:
        "Panel data regression, survey sampling, and decision analysis to uncover the factors behind real-world outcomes.",
      sort_order: "1",
      published: "TRUE",
    },
    {
      id: "srv_2",
      title: "Data Visualization & Dashboards",
      icon_key: "eye",
      short_description:
        "Excel and Power BI dashboards and infographics that make workforce, public, and business data easy to understand.",
      sort_order: "2",
      published: "TRUE",
    },
    {
      id: "srv_3",
      title: "Data Management & Reporting",
      icon_key: "cpu",
      short_description:
        "Organizing, cleaning, and summarizing records into clear reports that support planning and decision making.",
      sort_order: "3",
      published: "TRUE",
    },
  ],
  projects: [
    {
      id: "project_001",
      slug: "minimum-wage-panel-regression",
      title: "Minimum Wage Analysis — Central Java",
      category: "statistics",
      short_description:
        "Panel data regression on district/city minimum wages in Central Java Province.",
      long_description:
        "Undergraduate thesis: Analysis of Factors Affecting District / City Minimum Wages in Central Java Province Using Panel Data Regression.",
      tech_tags: "Panel Data Regression | EViews | Statistics",
      project_date: "2026-04",
      featured: "TRUE",
      sort_order: "1",
      published: "TRUE",
    },
    {
      id: "project_002",
      slug: "bri-workforce-dashboard",
      title: "Workforce Dashboards — Bank BRI",
      category: "data-visualization",
      short_description:
        "Excel and Power BI dashboards for workforce distribution, demographics, and staffing gaps.",
      long_description:
        "Developed dashboards to visualize workforce distribution, employee demographics, and staffing gaps, and analyzed workforce fulfillment against organizational staffing requirements.",
      tech_tags: "Power BI | Excel | Human Capital",
      project_date: "2026-08",
      featured: "TRUE",
      sort_order: "2",
      published: "TRUE",
    },
    {
      id: "project_003",
      slug: "public-complaint-infographics",
      title: "Public Complaint Data — Diskominfo Karanganyar",
      category: "data-visualization",
      short_description:
        "Organized public complaint data on facilities and infrastructure and turned it into informative posters.",
      long_description:
        "Compiled public complaint data regarding public facilities and infrastructure requiring improvement, created poster visualizations, and helped publish results through the agency's social media.",
      tech_tags: "Data Visualization | Infographic | Data Cleaning",
      project_date: "2024-01",
      featured: "TRUE",
      sort_order: "3",
      published: "TRUE",
    },
    {
      id: "project_004",
      slug: "solfaction-infographic",
      title: "National Infographic Competition — SOLFACTION",
      category: "data-visualization",
      short_description: "1st place in the SOLFACTION national infographic competition.",
      long_description:
        "Won first place in the National Infographic Competition, SOLFACTION (2024).",
      tech_tags: "Infographic | Data Storytelling",
      project_date: "2024-01",
      featured: "FALSE",
      sort_order: "4",
      published: "TRUE",
    },
  ],
  experience: [
    {
      id: "exp_1",
      job_title: "Internship – Human Capital Business Partner",
      company: "PT Bank Rakyat Indonesia (Persero) Tbk",
      employment_type: "Internship",
      location: "Jakarta, Indonesia",
      start_date: "2026-08",
      end_date: "",
      is_current: "TRUE",
      summary: "Human capital data management, analysis, and dashboarding.",
      achievements:
        "Assisted in employee data management and administration of employee records.\nSupported employee promotion, rotation, and workforce placement data processing.\nAnalyzed workforce fulfillment by comparing existing employees with organizational staffing requirements.\nDeveloped Excel and Power BI dashboards to visualize workforce distribution, employee demographics, and staffing gaps.\nPrepared data summaries and reports to support Human Capital planning and decision making.",
      sort_order: "1",
      published: "TRUE",
    },
    {
      id: "exp_2",
      job_title: "Internship – Data Analyst",
      company: "Diskominfo Karanganyar",
      employment_type: "Internship",
      location: "Karanganyar, Indonesia",
      start_date: "2024-01",
      end_date: "2024-02",
      is_current: "FALSE",
      summary: "Public complaint data analysis and visual communication.",
      achievements:
        "Compiled and organized public complaint data regarding public facilities and infrastructure requiring improvement.\nCreated data visualizations in the form of informative posters to facilitate clear and effective communication of information.\nAssisted in publishing data analysis results through the agency's social media platforms.",
      sort_order: "2",
      published: "TRUE",
    },
    {
      id: "exp_3",
      job_title: "Staff – Business Development",
      company: "HIMASTA",
      employment_type: "Organization",
      location: "Surakarta, Indonesia",
      start_date: "2023-05",
      end_date: "2023-12",
      is_current: "FALSE",
      summary: "Entrepreneurship and business development programs.",
      achievements:
        "Assisted in planning and implementing entrepreneurship and business development programs.\nManaged organizational business activities and supported product marketing strategies.\nIdentified business opportunities and developed business ideas to increase organizational revenue.",
      sort_order: "3",
      published: "TRUE",
    },
  ],
  education: [
    {
      id: "edu_1",
      institution: "Sebelas Maret University",
      degree: "Bachelor Degree in Statistics",
      major: "Statistics",
      start_year: "2022",
      end_year: "2026",
      gpa: "3.55",
      description:
        "Relevant courses: Business Analytics, Decision Analysis, Data Exploration and Visualization, Data Mining, Machine Learning, Sampling and Survey Methods, Database Management, Management Information Systems.",
      thesis_title:
        "Analysis Of Factors Affecting District / City Minimum Wages In Central Java Province Using Panel Data Regression",
      sort_order: "1",
      published: "TRUE",
    },
  ],
  skills: [
    "Python|Programming Language",
    "EViews|Programming Language",
    "R|Programming Language",
    "Excel|Microsoft Office",
    "Word|Microsoft Office",
    "PowerPoint|Microsoft Office",
    "Power BI|Tools",
    "Critical Thinking|Soft Skills",
    "Problem Solving|Soft Skills",
    "Communication|Soft Skills",
    "Adaptability|Soft Skills",
    "Teamwork|Soft Skills",
  ].map((entry, index) => {
    const [skill_name, skill_group] = entry.split("|");
    return {
      id: `sk_${index + 1}`,
      skill_name,
      skill_group,
      sort_order: String(index + 1),
      published: "TRUE",
    };
  }),
  publications: [],
  awards: [
    {
      id: "awd_1",
      title: "1st Place, National Infographic Competition",
      issuer: "SOLFACTION",
      award_date: "2024",
      description: "Won first place in the national infographic competition.",
      sort_order: "1",
      published: "TRUE",
    },
  ],
  certifications: [
    {
      id: "cert_1",
      name: "1st Place (Juara 1) - National Infographic Competition, SOLFACTION 35th",
      issuer: "Keluarga Mahasiswa Ilmu Tanah, Universitas Sebelas Maret",
      issue_year: "2024",
      credential_id: "266/UN27.07/KM.04.02/2024",
      credential_url: "",
      sort_order: "1",
      published: "TRUE",
    },
  ],
  social_links: [
    {
      id: "soc_1",
      platform: "Email",
      label: "Email",
      url: "mailto:apriliadnashindya@gmail.com",
      icon_key: "mail",
      sort_order: "1",
      published: "TRUE",
    },
  ],
  contact_items: [
    {
      id: "cnt_1",
      contact_type: "Location",
      label: "Based in",
      value: "Indonesia",
      icon_key: "map-pin",
      sort_order: "1",
      published: "TRUE",
    },
    {
      id: "cnt_2",
      contact_type: "Email",
      label: "Email",
      value: "apriliadnashindya@gmail.com",
      url: "mailto:apriliadnashindya@gmail.com",
      icon_key: "mail",
      sort_order: "2",
      published: "TRUE",
    },
  ],
};
