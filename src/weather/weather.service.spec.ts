import { Test, TestingModule } from '@nestjs/testing';
import { WeatherService } from './weather.service';
import axios from 'axios';

jest.mock('axios');
const MockedAxios = axios as jest.Mocked<typeof axios>;
describe('WeatherService', () => {
  let service: WeatherService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [WeatherService],
    }).compile();

    service = module.get<WeatherService>(WeatherService);
  });

  it('returns weather data for a valid city', () => {
   MockedAxios.get.mockResolvedValue({
      data: {
        cod: 200,
        name: 'London',
        main: { temp: 280.15 },
        weather: [{ main: 'Clear' }]
      }
    });

    return service.getWeather('London').then(res => {
      expect(res).toEqual({
        city: 'London',
        temperature: 280.15,
        condition: 'Clear'
      });
    });
  });

  it('returns validation error for empty city', () => {
    return service.getWeather('').then(res => {
      expect(res).toEqual({
        success: false,
        error: 'VALIDATION_ERROR',
        message: 'City name is required'
      });
    });
  });



})