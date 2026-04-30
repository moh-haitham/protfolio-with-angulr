import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Ibasics, IContact } from '../models/contact.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ContactService {
constructor(private _http:HttpClient ) {}
private apibasics = 'http://localhost:3000/basics';
private apiContact = 'http://localhost:3000/contact';
getbasics():Observable<Ibasics[]>{
return this._http.get<Ibasics[]>(`${this.apibasics}/get-basics`);
}ibasicsbasics(id:string,data:Ibasics):Observable<Ibasics>{
return this._http.put<Ibasics>(`${this.apibasics}/edite-basics/${id}`,data)
}
postbasics(data:Ibasics):Observable<Ibasics>{
return this._http.post<Ibasics>(`${this.apibasics}/add-basics`,data);
}
putbasics(id:String,data:Ibasics):Observable<Ibasics>{
return this._http.put<Ibasics>(`${this.apibasics}/edite-basics/${id}`,data)
}
deletebasics(id:string):Observable<Ibasics>{
  return this._http.delete<Ibasics>(`${this.apibasics}/delete-basics`)
}
////////////////////////////////////////////////////////////////////////////////////////////

getContact(): Observable<IContact[]> { // أضفنا مصفوفة هنا لتعمل مع الـ Table
  return this._http.get<IContact[]>(`${this.apiContact}/show-contact`);
}
postContact(data:IContact):Observable<IContact>{
  return this._http.post<IContact>(`${this.apiContact}/add-contact`,data)
}
putContact(id:String,data:IContact):Observable<IContact>{
return this._http.put<IContact>(`${this.apiContact}/edite-contact/${id}`,data)
}
deleteContact(id: string): Observable<any> {
  // تصحيح المسار ليتوافق مع الـ Router في الـ Backend (delete-contact)
  return this._http.delete(`${this.apiContact}/delete-contact/${id}`);
}
}
