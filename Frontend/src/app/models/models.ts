// Auth Models
export interface RegisterDto {
  fullName: string;
  email: string;
  password: string;
  role: string;
}

export interface LoginDto {
  email: string;
  password: string;
}

export interface AuthResponse {
  userId: number;
  fullName: string;
  email: string;
  role: string;
  token: string;
}

// Job Models
export interface Job {
  id: number;
  title: string;
  description?: string;
  location?: string;
  salary?: number;
  isActive?: boolean;
  createdAt?: string;
  employerId: number;
  employerName: string;
  applicationCount: number;
}

export interface CreateJobDto {
  title: string;
  description?: string;
  location?: string;
  salary?: number;
}

export interface UpdateJobDto {
  title?: string;
  description?: string;
  location?: string;
  salary?: number;
  isActive?: boolean;
}

// Application Models
export interface Application {
  id: number;
  jobId: number;
  jobTitle: string;
  candidateId: number;
  candidateName: string;
  candidateEmail: string;
  employerName: string;
  resumeId: number;
  resumeFilePath: string;
  status: string;
  appliedAt?: string;
}

export interface CreateApplicationDto {
  jobId: number;
  resumeId: number;
}

export interface UpdateStatusDto {
  status: string;
}

// Resume Models
export interface Resume {
  id: number;
  candidateId: number;
  filePath: string;
  uploadedAt?: string;
}

// Admin Models
export interface Dashboard {
  totalUsers: number;
  totalJobs: number;
  totalApplications: number;
  activeJobs: number;
  totalEmployers: number;
  totalCandidates: number;
}

export interface UserDto {
  id: number;
  fullName: string;
  email: string;
  role: string;
  isActive: boolean;
  createdAt?: string;
}
