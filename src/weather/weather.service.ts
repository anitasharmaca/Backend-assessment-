import { Injectable } from '@nestjs/common';
import axios from 'axios';

type WeatherResponse = {
    city: string;
    temperature: number;
    condition: string;
}

type ErrorResponse = {
    success: false;
    error: 'API_ERROR' | 'VALIDATION_ERROR' | string;
    message: string;
}

@Injectable()
export class WeatherService {
    private cache = new Map<string, {data: WeatherResponse; time: string}>();

    async getWeather(city: string): Promise<WeatherResponse | ErrorResponse> {
        if(!city) {
            return {
                success: false,
                error: 'VALIDATION_ERROR',
                message: 'City name is required'
            };
        }

        // Check cache first
        const cached = this.cache.get(city);
        const now = Date.now();
        if (cached && (now - new Date(cached.time).getTime()) < 10 * 60 * 1000) {
            return cached.data;
        }

        const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=mock_key`;
        try {
            const data = await this.retryRequest(url, 2);

           if (data.cod !== 200) {
                return {
                    success: false,
                    error: 'API_ERROR',
                    message: data.message || 'Failed to fetch weather data'
                };
            }

            const weatherData: WeatherResponse = {
                city: data.name,
                temperature: data.main.temp,
                condition: data.weather[0].main
            };
            this.cache.set(city, {data: weatherData, time: Date.now().toString()});
            return weatherData;

        } catch (error) {
            return {
                success: false,
                error: 'API_ERROR',
                message: 'Failed to fetch weather data'
            };
        }    
    }

    private async retryRequest(url: string, retries: number) {
        let delay = 1000;
        for (let attempt = 0; attempt <= retries; attempt++) {
            try {
                const response = await axios.get(url);
                const data = await response.data;
                return data;
            } catch (error) {
                if (attempt === retries) throw error;
                await new Promise(resolve => setTimeout(resolve, delay));
                delay *= 2;
            }
        }
    }



}