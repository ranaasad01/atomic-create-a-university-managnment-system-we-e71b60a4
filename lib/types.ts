export type StudentStatus = "Active" | "Inactive" | "Graduated" | "Suspended";
export type FacultyStatus = "Active" | "On Leave" | "Retired";
export type CourseStatus = "Active" | "Inactive" | "Archived";
export type AttendanceStatus = "Present" | "Absent" | "Late" | "Excused";
export type Grade = "A+" | "A" | "A-" | "B+" | "B" | "B-" | "C+" | "C" | "C-" | "D" | "F";
export type AnnouncementCategory = "Academic" | "Administrative" | "Event" | "Emergency" | "General";
export type Role = "Admin" | "Faculty" | "Student";

export interface Student {
  id: string;
  name: string;
  email: string;
  phone: string;
  departmentId: string;
  enrollmentYear: number;
  status: StudentStatus;
  gpa: number;
  avatar: string;
  address: string;
  dateOfBirth: string;
  gender: "Male" | "Female" | "Other";
  enrolledCourses: string[];
}

export interface Faculty {
  id: string;
  name: string;
  email: string;
  phone: string;
  departmentId: string;
  designation: string;
  status: FacultyStatus;
  joinDate: string;
  avatar: string;
  specialization: string;
  courses: string[];
  publications: number;
  education: string;
}

export interface Course {
  id: string;
  code: string;
  name: string;
  departmentId: string;
  facultyId: string;
  credits: number;
  status: CourseStatus;
  enrolledStudents: string[];
  schedule: string;
  room: string;
  description: string;
  semester: string;
  maxCapacity: number;
}

export interface Department {
  id: string;
  name: string;
  code: string;
  headFacultyId: string;
  facultyCount: number;
  studentCount: number;
  courseCount: number;
  description: string;
  established: number;
  building: string;
}

export interface Enrollment {
  id: string;
  studentId: string;
  courseId: string;
  enrollmentDate: string;
  status: "Enrolled" | "Dropped" | "Completed";
  grade?: Grade;
}

export interface AttendanceRecord {
  id: string;
  studentId: string;
  courseId: string;
  date: string;
  status: AttendanceStatus;
}

export interface GradeRecord {
  id: string;
  studentId: string;
  courseId: string;
  midterm: number;
  final: number;
  assignments: number;
  total: number;
  grade: Grade;
  semester: string;
}

export interface TimetableSlot {
  id: string;
  courseId: string;
  day: "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday";
  startTime: string;
  endTime: string;
  room: string;
  facultyId: string;
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  category: AnnouncementCategory;
  author: string;
  date: string;
  priority: "High" | "Medium" | "Low";
  targetAudience: Role[];
}
