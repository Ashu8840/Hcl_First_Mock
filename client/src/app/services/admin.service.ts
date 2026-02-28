import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";
import {
  Application,
  Dashboard,
  Job,
  UpdateStatusDto,
  UserDto,
} from "../models/models";
import { environment } from "../../environments/environment";

@Injectable({ providedIn: "root" })
export class AdminService {
  private apiUrl = `${environment.apiUrl}/admin`;

  constructor(private http: HttpClient) {}

  getDashboard(): Observable<Dashboard> {
    return this.http.get<Dashboard>(`${this.apiUrl}/dashboard`);
  }

  getUsers(): Observable<UserDto[]> {
    return this.http.get<UserDto[]>(`${this.apiUrl}/users`);
  }

  toggleUser(id: number): Observable<UserDto> {
    return this.http.put<UserDto>(`${this.apiUrl}/users/${id}/toggle`, {});
  }

  getJobs(): Observable<Job[]> {
    return this.http.get<Job[]>(`${this.apiUrl}/jobs`);
  }

  deleteJob(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/jobs/${id}`);
  }

  getApplications(): Observable<Application[]> {
    return this.http.get<Application[]>(`${this.apiUrl}/applications`);
  }

  updateApplicationStatus(
    id: number,
    dto: UpdateStatusDto,
  ): Observable<Application> {
    return this.http.put<Application>(
      `${this.apiUrl}/applications/${id}/status`,
      dto,
    );
  }
}
