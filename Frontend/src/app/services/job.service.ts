import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CreateJobDto, Job, UpdateJobDto } from '../models/models';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class JobService {
  private apiUrl = `${environment.apiUrl}/jobs`;

  constructor(private http: HttpClient) {}

  getAll(search?: string, location?: string): Observable<Job[]> {
    let params = new HttpParams();
    if (search) params = params.set('search', search);
    if (location) params = params.set('location', location);
    return this.http.get<Job[]>(this.apiUrl, { params });
  }

  getById(id: number): Observable<Job> {
    return this.http.get<Job>(`${this.apiUrl}/${id}`);
  }

  getMyJobs(): Observable<Job[]> {
    return this.http.get<Job[]>(`${this.apiUrl}/employer`);
  }

  create(dto: CreateJobDto): Observable<Job> {
    return this.http.post<Job>(this.apiUrl, dto);
  }

  update(id: number, dto: UpdateJobDto): Observable<Job> {
    return this.http.put<Job>(`${this.apiUrl}/${id}`, dto);
  }

  delete(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
