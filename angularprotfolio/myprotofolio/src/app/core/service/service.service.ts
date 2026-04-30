import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Igall, Iserv } from '../models/service.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ServiceService {
constructor(private _http:HttpClient ){}

private servURL = 'http://localhost:3000/serv';
private galURL ='http://localhost:3000/gall'

getServices() : Observable<Iserv[]>{
return this._http.get<Iserv[]>(`${this.servURL}/serv-get`)
}
postServices(data:FormData ):Observable<Iserv> {
  return this._http.post<Iserv>(`${this.servURL}/serv-add`,data)
}
putService(data:FormData,id:String):Observable<Iserv>{
  return this._http.put<Iserv>(`${this.servURL}/serv-edite/${id}`,data)
}
deleteService(id:string):Observable<Iserv>{
return this._http.delete<Iserv>(`${this.servURL}/serv-delete/${id}`)
}
///////////////////////////////////////////////////////////////////////////////////////////////////////////////////
getGall():Observable<Igall[]>{
return this._http.get<Igall[]>(`${this.galURL}/gall-get`)
}
putGall(id:string,data:FormData):Observable<Igall>{
  return this._http.put<Igall>(`${this.galURL}/gall-edite/${id}`,data)
}
postGall(data:FormData):Observable<Igall>{

return this._http.post<Igall>(`${this.galURL}/gall-add`,data)
}
deleteGall(id:string):Observable<Igall>{
  return this._http.delete<Igall>(`${this.galURL}/gall-delete/${id}`)

}





}
