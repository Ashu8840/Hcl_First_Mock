import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";
import { Resume } from "../models/models";
import { environment } from "../../environments/environment";

@Injectable({ providedIn: "root" })
export class ResumeService {
  private apiUrl = `${environment.apiUrl}/resumes`;

  constructor(private http: HttpClient) {}

  upload(file: File): Observable<Resume> {
    const form = new FormData();
    form.append("file", file);
    return this.http.post<Resume>(`${this.apiUrl}/upload`, form);
  }

  getMyResumes(): Observable<Resume[]> {
    return this.http.get<Resume[]>(this.apiUrl);
  }

  delete(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

  getDownloadUrl(id: number): string {
    return `${this.apiUrl}/download/${id}`;
  }

  download(id: number): Observable<Blob> {
    return this.http.get(`${this.apiUrl}/download/${id}`, {
      responseType: "blob",
    });
  }
}
