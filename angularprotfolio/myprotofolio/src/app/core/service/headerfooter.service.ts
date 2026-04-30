import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Iheaderfooter } from '../models/headerfooter.model';

@Injectable({
  providedIn: 'root',
})
export class HeaderfooterService {
constructor(private _http:HttpClient){}
private apiHF =`http://localhost:3000/headerfooter`;
getHF():Observable<Iheaderfooter[]>{
return this._http.get<Iheaderfooter[]>(`${this.apiHF}/headerfooter-get`)
}
postHF(data:Iheaderfooter):Observable<Iheaderfooter>{
  return this._http.post<Iheaderfooter>(`${this.apiHF}/headerfooter-create`,data)
}
putHF(id:String,data:Iheaderfooter):Observable<Iheaderfooter>{
return this._http.put<Iheaderfooter>(`${this.apiHF}/headerfooter-edite/${id}`,data)
}
deleteHF(id:string):Observable<Iheaderfooter>{
  return this._http.delete<Iheaderfooter>(`${this.apiHF}/headerfooter-delete/${id}`)
}














}
