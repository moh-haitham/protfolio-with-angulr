import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Iabout, Ifounder } from '../models/about.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AboutService {
constructor( private _http:HttpClient){}

private apiabout = 'http://localhost:3000/about';
private apifounder = 'http://localhost:3000/founder';


// 1. هنا بنحدد الـ Return بتاع الدالة (عشان الـ Component يشوفه)
getAboutData():Observable<Iabout[]>{
  // 2. هنا بنعرف الـ HttpClient نوع البيانات اللي جاية من الـ API
return this._http.get<Iabout[]>(`${this.apiabout}/get-about`);

}
postAboutData(aboutdata:FormData):Observable<Iabout>{

return this._http.post<Iabout>(`${this.apiabout}/post-about`,aboutdata);

}
putAboutData( id:string,aboutdata:FormData):Observable<Iabout>{

  return this._http.put<Iabout>(`${this.apiabout}/put-about/${id}`,aboutdata);

}
deleteAboutData(id:string):Observable<Iabout>{
return this._http.delete<Iabout>(`${this.apiabout}/delete-about/${id}`)

}
//ده صح بس الافضل اخليه يرجع json علشان يبقي الكود uniform
// deleteAboutData(id:string): Observable<string>{
// // بنضيف responseType عشان الأنجلر ميتوقعش JSON ويقبل النص العادي
//   return this._http.delete(`${this.apiURL}/delete-about/${id}`,{responseType:'text'})

// }
////////////////////////////////////////////////////////////////////////////////////////////////

// 1. هنا بنحدد الـ Return بتاع الدالة (عشان الـ Component يشوفه)
getFounderData():Observable<Ifounder[]>{
  // 2. هنا بنعرف الـ HttpClient نوع البيانات اللي جاية من الـ API
  return this._http.get<Ifounder[]>(`${this.apifounder}/get-founder`);

}
postFounderData(founderdata:FormData):Observable<Ifounder>{

  return this._http.post<Ifounder>(`${this.apifounder}/post-founder`,founderdata);

}
putFounderData( id:string,founderdata:FormData):Observable<Ifounder>{

  return this._http.put<Ifounder>(`${this.apifounder}/put-founder/${id}`,founderdata);

}
deleteFounderData(id:string):Observable<Ifounder>{
return this._http.delete<Ifounder>(`${this.apifounder}/delete-founder/${id}`)

}
//ده صح بس الافضل اخليه يرجع json علشان يبقي الكود uniform
// deleteAboutData(id:string): Observable<string>{
  // // بنضيف responseType عشان الأنجلر ميتوقعش JSON ويقبل النص العادي
  //   return this._http.delete(`${this.apiURL}/delete-about/${id}`,{responseType:'text'})

// }

}
