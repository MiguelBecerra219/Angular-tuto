import { HttpClient } from '@angular/common/http'
import { inject, Injectable } from '@angular/core'
import { environment } from '../../environments/environments';
import type  { GiphyuResponse } from '../interfaces/giphy.interfaces';

@Injectable({providedIn: 'root'})
export class GifService {

    private http = inject(HttpClient);

    loadTrendingGifs() {
    this.http.get<GiphyuResponse>(`${ environment.giphyUrl }/gifs/trending`, {
        params: {
            api_key: environment.giphyApiKey,
            limit: 20,
        }
    })
    }
}