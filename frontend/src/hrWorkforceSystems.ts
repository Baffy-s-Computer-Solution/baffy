export type HrSystemCategory = {
  title: string;
  systems: {
    number: number;
    title: string;
    startingPrice: string;
  }[];
};

export const hrSystemCategories: HrSystemCategory[] = [
  {
    title: "Core HR and employee administration",
    systems: [
      { number: 1, title: "Employee Suggestion and Feedback Portal", startingPrice: "M20,000" },
      { number: 2, title: "Employee Communication System", startingPrice: "M22,000" },
      { number: 3, title: "Employee Document Expiry Tracker", startingPrice: "M25,000" },
      { number: 4, title: "Employee Information System (EIS)", startingPrice: "M30,000" },
      { number: 5, title: "HR Policy Management System", startingPrice: "M30,000" },
      { number: 6, title: "Organisational Structure Management System", startingPrice: "M32,000" },
      { number: 7, title: "HR Service Request System", startingPrice: "M32,000" },
      { number: 8, title: "Employee Helpdesk System", startingPrice: "M35,000" },
      { number: 9, title: "Employee Onboarding and Offboarding System", startingPrice: "M35,000" },
      { number: 10, title: "HR Document Management System", startingPrice: "M40,000" },
      { number: 11, title: "Contract Management System", startingPrice: "M40,000" },
      { number: 12, title: "Human Resource Management System (HRMS)", startingPrice: "M60,000" },
    ],
  },
  {
    title: "Attendance, leave and workforce management",
    systems: [
      { number: 13, title: "Employee Attendance Management System", startingPrice: "M35,000" },
      { number: 14, title: "Leave Management System", startingPrice: "M30,000" },
      { number: 15, title: "Overtime Management System", startingPrice: "M25,000" },
      { number: 16, title: "Timesheet Management System", startingPrice: "M30,000" },
      { number: 17, title: "Remote Workforce Management System", startingPrice: "M40,000" },
      { number: 18, title: "Shift Scheduling System", startingPrice: "M40,000" },
      { number: 19, title: "Workforce Planning System", startingPrice: "M50,000" },
      { number: 20, title: "Biometric Attendance System", startingPrice: "M55,000" },
    ],
  },
  {
    title: "Payroll and financial HR systems",
    systems: [
      { number: 21, title: "Payslip and Salary Portal", startingPrice: "M25,000" },
      { number: 22, title: "Expense Reimbursement System", startingPrice: "M30,000" },
      { number: 23, title: "Loan and Salary Advance Management System", startingPrice: "M35,000" },
      { number: 24, title: "Pension Management System", startingPrice: "M40,000" },
      { number: 25, title: "Payroll Reconciliation System", startingPrice: "M40,000" },
      { number: 26, title: "Compensation and Benefits Management System", startingPrice: "M45,000" },
      { number: 27, title: "Tax and Statutory Deduction System", startingPrice: "M50,000" },
      { number: 28, title: "Payroll Management System", startingPrice: "M75,000" },
    ],
  },
  {
    title: "Employee portals and internal services",
    systems: [
      { number: 29, title: "Employee Self Service Portal (ESS)", startingPrice: "M50,000" },
      { number: 30, title: "Manager Self Service Portal (MSS)", startingPrice: "M50,000" },
      { number: 31, title: "Internal Employee Portal", startingPrice: "M50,000" },
      { number: 32, title: "Digital HR Forms System", startingPrice: "M35,000" },
      { number: 33, title: "Benefits Administration Platform", startingPrice: "M55,000" },
    ],
  },
  {
    title: "Recruitment and talent acquisition",
    systems: [
      { number: 34, title: "Employee Referral System", startingPrice: "M25,000" },
      { number: 35, title: "Interview Scheduling System", startingPrice: "M28,000" },
      { number: 36, title: "CV and Resume Database System", startingPrice: "M30,000" },
      { number: 37, title: "Job Application Screening System", startingPrice: "M35,000" },
      { number: 38, title: "Background Verification Management System", startingPrice: "M35,000" },
      { number: 39, title: "Recruitment Management System", startingPrice: "M45,000" },
      { number: 40, title: "Applicant Tracking System (ATS)", startingPrice: "M50,000" },
      { number: 41, title: "Recruitment Portal", startingPrice: "M50,000" },
    ],
  },
  {
    title: "Performance and employee development",
    systems: [
      { number: 42, title: "Employee Appraisal System", startingPrice: "M30,000" },
      { number: 43, title: "Skills Management System", startingPrice: "M30,000" },
      { number: 44, title: "KPI Management System", startingPrice: "M35,000" },
      { number: 45, title: "Career Development System", startingPrice: "M35,000" },
      { number: 46, title: "360 Degree Feedback System", startingPrice: "M38,000" },
      { number: 47, title: "OKR Management System", startingPrice: "M40,000" },
      { number: 48, title: "Performance Management System", startingPrice: "M45,000" },
      { number: 49, title: "Succession Planning System", startingPrice: "M45,000" },
    ],
  },
  {
    title: "Training and learning management",
    systems: [
      { number: 50, title: "Certification Management System", startingPrice: "M25,000" },
      { number: 51, title: "Professional Development Portal", startingPrice: "M30,000" },
      { number: 52, title: "Training Needs Analysis System", startingPrice: "M30,000" },
      { number: 53, title: "Employee Training Management System", startingPrice: "M35,000" },
      { number: 54, title: "Internship and Graduate Programme Management System", startingPrice: "M38,000" },
      { number: 55, title: "Learning Management System (LMS)", startingPrice: "M65,000" },
    ],
  },
  {
    title: "Employee relations and workplace management",
    systems: [
      { number: 56, title: "Conflict Resolution Management System", startingPrice: "M30,000" },
      { number: 57, title: "Workplace Incident Management System", startingPrice: "M35,000" },
      { number: 58, title: "Employee Grievance Management System", startingPrice: "M38,000" },
      { number: 59, title: "Disciplinary Management System", startingPrice: "M40,000" },
      { number: 60, title: "Employee Relations Case Management System", startingPrice: "M45,000" },
      { number: 61, title: "Employee Engagement System", startingPrice: "M35,000" },
      { number: 62, title: "Whistleblowing Management Portal", startingPrice: "M45,000" },
    ],
  },
  {
    title: "Compliance, governance and auditing",
    systems: [
      { number: 63, title: "HR Audit Management System", startingPrice: "M38,000" },
      { number: 64, title: "Compliance Management System", startingPrice: "M50,000" },
    ],
  },
  {
    title: "Advanced enterprise platforms",
    systems: [
      { number: 65, title: "HR Analytics and Intelligence Platform", startingPrice: "M65,000" },
      { number: 66, title: "Workforce Intelligence System", startingPrice: "M70,000" },
      { number: 67, title: "HR Workflow Automation Platform", startingPrice: "M80,000" },
    ],
  },
];
