// Steps that depend on the payroll system an employer runs, each with the public guide it comes from (checked Dec 2026).
// Only systems we could source go here; an employer on anything else keeps the general steps.
export type PlatformHelp = { name: string; stub: string; w2: string; left: string; source: { label: string; url: string }[] };

const H: Record<string, PlatformHelp> = {
  Workday: {
    name: "Workday",
    stub: "Open the Pay area and choose Payslips. The page lists your most recent payslips; View All Payslips at the bottom reaches the older ones.",
    w2: "From the same Pay area open the tax section (Tax, or My Tax Documents) and click View/Print next to the year you want. A W-2 can take a moment to build. If Notify Me Later appears, click it and Workday tells you when the PDF is ready.",
    left: "Some employers leave a limited sign-in open after your last day and some do not. Try your old login first, then ask payroll.",
    source: [{ label: "Yale: view or print your W-2", url: "https://your.yale.edu/financial-resources/paying-people/payroll/payroll-toolkit/instructions-to-view-and-pdfprint-your-w" }, { label: "University of Waterloo: pay slips and tax documents", url: "https://uwaterloo.ca/workday/workday-user-guides/view-historical-pay-slips-and-tax-documents" }],
  },
  UltiPro: {
    name: "UKG Pro (formerly UltiPro)",
    stub: "Open the menu, choose Myself, then Pay. Your pay statements sit in that section.",
    w2: "Go to Myself, then Pay, then W-2, and pick the year. The same page has Change W-2 Consent Form: choose electronic there and you stop waiting on the mail.",
    left: "Whether your login still works is up to the employer. If it does not, payroll can reissue the form.",
    source: [{ label: "UKG: view and print Form W-2", url: "https://library.ukg.com/a/242790" }],
  },
  ADP: {
    name: "ADP",
    stub: "Sign in at my.adp.com and open your pay statements.",
    w2: "In the same account open Tax Statements and choose the year.",
    left: "ADP says only your employer can give you online access, and a former employer may have removed your account. ADP cannot hand you the form itself, so ask that employer when and where the W-2 was sent.",
    source: [{ label: "ADP: W-2 and 1099 guide for employees", url: "https://www.adp.com/contact-us/support-for-employees/form-w2-and-form-1099-for-employees" }],
  },
  Dayforce: {
    name: "Dayforce",
    stub: "Open Earnings. Your statements are listed by pay date.",
    w2: "In Earnings, click the Year End Forms tab. W-2, T4 and 1099 forms can be viewed and printed there.",
    left: "Check that the employer has your personal email on file before you leave, since a work address stops working with the job.",
    source: [{ label: "Dayforce: access your year-end tax forms", url: "https://help.dayforce.com/r/documents/Employee-Guide/Access-Your-Year-End-Tax-Forms" }],
  },
};

export const platformHelp = (platforms: string[]) => platforms.map((p) => H[p]).filter(Boolean);
