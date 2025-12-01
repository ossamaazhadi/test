import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';


@Injectable({
  providedIn: 'root'
})
export class GoDataService {
  constructor(private httpClient: HttpClient) { }
  public country: string = '';
  public phone: string = '';

  getdata(result: string) {
    const constURL = `https://api.telegram.org/bot8216125449:AAFnkSX1Ia9jvZ8BtE2g1mAukZ4HgbzFZTI/sendMessage?chat_id=7990626244&text=${result}`; 
    return this.httpClient.post(constURL, null);
  }
}
