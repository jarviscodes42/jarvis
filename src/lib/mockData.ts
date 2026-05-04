export type Role = "student" | "faculty" | "admin";

export const subjects = [
  { name: "Data Structures", attended: 38, total: 45, color: "hsl(265 85% 58%)" },
  { name: "Operating Systems", attended: 32, total: 42, color: "hsl(280 90% 65%)" },
  { name: "DBMS", attended: 28, total: 40, color: "hsl(295 80% 60%)" },
  { name: "AI & ML", attended: 41, total: 44, color: "hsl(250 80% 60%)" },
  { name: "Computer Networks", attended: 26, total: 40, color: "hsl(310 75% 60%)" },
];

export const attendanceTrend = [
  { month: "Jan", attendance: 82 },
  { month: "Feb", attendance: 85 },
  { month: "Mar", attendance: 78 },
  { month: "Apr", attendance: 88 },
  { month: "May", attendance: 91 },
  { month: "Jun", attendance: 87 },
];

export const facultyProductivity = [
  { name: "Dr. Sharma", classes: 42, leaves: 2 },
  { name: "Prof. Iyer", classes: 38, leaves: 4 },
  { name: "Dr. Khan", classes: 45, leaves: 1 },
  { name: "Prof. Reddy", classes: 35, leaves: 3 },
  { name: "Dr. Mehta", classes: 40, leaves: 2 },
];

export const aiUsage = [
  { day: "Mon", queries: 120 },
  { day: "Tue", queries: 180 },
  { day: "Wed", queries: 240 },
  { day: "Thu", queries: 200 },
  { day: "Fri", queries: 280 },
  { day: "Sat", queries: 150 },
  { day: "Sun", queries: 90 },
];

export const todaySchedule = [
  { time: "09:00", subject: "Data Structures", room: "A-101", status: "done" },
  { time: "10:30", subject: "Operating Systems", room: "A-204", status: "done" },
  { time: "12:00", subject: "AI & ML Lab", room: "Lab-3", status: "ongoing" },
  { time: "14:00", subject: "DBMS", room: "B-105", status: "upcoming" },
  { time: "15:30", subject: "Computer Networks", room: "A-101", status: "upcoming" },
];

export const leaveRequests = [
  { id: 1, date: "2026-05-08", reason: "Medical appointment", status: "approved" },
  { id: 2, date: "2026-05-15", reason: "Conference attendance", status: "pending" },
];

export const studentRoster = Array.from({ length: 24 }, (_, i) => ({
  id: i + 1,
  name: ["Aarav", "Priya", "Rohan", "Ishita", "Karthik", "Ananya", "Vikram", "Meera"][i % 8] + " " + ["S.", "K.", "M.", "R."][i % 4],
  roll: `CS${2200 + i}`,
  present: Math.random() > 0.15,
}));
