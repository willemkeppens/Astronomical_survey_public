import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class DatabaseService {
  constructor(private http: HttpClient) {}


  addAnswer(name:string, description:string){
    console.log('database');
    const plan = {name,description}
    this.http.post('http://localhost:3000/api/results', plan).subscribe({
      next: (response: any) => {    
        console.log(response);
      error: (error: any) => console.error(error)
   }});
  }

  getAnswers(){
    return this.http.get('http://localhost:3000/api/results');
  }

  ngOnInit() {    
  }
}