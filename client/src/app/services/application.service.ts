import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";
import {
  Application,
  CreateApplicationDto,
  UpdateStatusDto,
} from "../models/models";
import { environment } from "../../environments/environment";

@Injectable({ providedIn: "root" })
export class ApplicationService {
  private apiUrl = `${environment.apiUrl}/applications`;

  constructor(private http: HttpClient) {}

  apply(dto: CreateApplicationDto): Observable<Application> {
    return this.http.post<Application>(this.apiUrl, dto);
  }

  getMyApplications(): Observable<Application[]> {
    return this.http.get<Application[]>(this.apiUrl);
  }

  getById(id: number): Observable<Application> {
    return this.http.get<Application>(`${this.apiUrl}/${id}`);
  }

  getByJob(jobId: number): Observable<Application[]> {
    return this.http.get<Application[]>(`${this.apiUrl}/job/${jobId}`);
  }

  updateStatus(id: number, dto: UpdateStatusDto): Observable<Application> {
    return this.http.put<Application>(`${this.apiUrl}/${id}/status`, dto);
  }
}
