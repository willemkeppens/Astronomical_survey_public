import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class DatabaseService {
  constructor(private http: HttpClient) {}


  addAnswer(data:any){
    console.log(data);
    const plan = {data}
    this.http.post('https://serveyserver.onrender.com/api/results', plan).subscribe({
      next: (response: any) => {    
        console.log(response);
      error: (error: any) => console.error(error)
   }});
  }

  getAnswers(){
    return this.http.get('https://serveyserver.onrender.com/api/results');
  }

  ngOnInit() {    
  }
}