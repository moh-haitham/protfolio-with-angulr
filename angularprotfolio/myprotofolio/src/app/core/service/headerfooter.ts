import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Iheaderfooter } from '../models/headerfooter.model';

@Injectable({
  providedIn: 'root',
})
export class HeaderfooterService {
constructor(private _http:HttpClient){}

private HFURL= 'http://localhost:3000/headerfooter';

getHF():Observable<Iheaderfooter[]>{
return this._http.get<Iheaderfooter[]>(`${this.HFURL}/headerfooter-get`)
}
putHF(id:string,data:Iheaderfooter):Observable<Iheaderfooter>{
  return this._http.put<Iheaderfooter>(`${this.HFURL}/headerfooter-edite/${id}`,data)
}
postHF(data:Iheaderfooter):Observable<Iheaderfooter>{
  return this._http.post<Iheaderfooter>(`${this.HFURL}/headerfooter-create`,data)
}
deleteHF(id:String):Observable<Iheaderfooter>{
 return this ._http.delete<Iheaderfooter>(`${this.HFURL}/headerfooter-delete/${id}`)
}












}
