import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LocalgpService {
  constructor(private http: HttpClient) { }
  geLocation(ipAddress: string): Observable<any> {
    const url = `https://ipinfo.io/${ipAddress}?token=70d30f3bfe0418`;
    return this.http.get(url);
  }
}
