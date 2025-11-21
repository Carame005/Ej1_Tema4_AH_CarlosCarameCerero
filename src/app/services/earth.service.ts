import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { EarthquakeResponse, Feature } from '../model/earthquake.model';

@Injectable({ providedIn: 'root' })
export class EarthService {

  private apiUrl = 'https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_day.geojson';

  constructor(private http: HttpClient) {}

  getLastEarthquake(): Observable<Feature> {
    return this.http.get<EarthquakeResponse>(this.apiUrl)
      .pipe(map(resp => resp.features[0]));
  }
}
