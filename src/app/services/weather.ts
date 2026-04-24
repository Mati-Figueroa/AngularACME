import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class Weather {
  apiKey = '6e010f707359e56daa10f228610b93a3';
  

  URI: string = `https://api.openweathermap.org/data/2.5/weather?appid=${this.apiKey}&units=metric&q=`;

  constructor(private http: HttpClient) { }

  getWeather(city: string, country: string) {

    console.log(`Obteniendo clima para ${city}, ${country}`);
    return this.http.get(`${this.URI}${city},${country}`);
  }
}