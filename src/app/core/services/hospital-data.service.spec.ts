import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import { MOCK_HOSPITAL_DATA } from '../../../testing/hospital-data.mock';
import { HOSPITAL_DATA_URL, HospitalDataService } from './hospital-data.service';

describe('HospitalDataService', () => {
  let service: HospitalDataService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(HospitalDataService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpMock.verify());

  it('loads hospital data from the local assets JSON file', () => {
    const request = httpMock.expectOne(HOSPITAL_DATA_URL);
    expect(request.request.method).toBe('GET');

    request.flush({ ...MOCK_HOSPITAL_DATA, name: 'Test Hospital' });

    expect(service.data()?.name).toBe('Test Hospital');
    expect(service.hospitalName()).toBe('Test Hospital');
    expect(service.hasError()).toBe(false);
  });

  it('falls back to the default hospital name before data loads', () => {
    httpMock.expectOne(HOSPITAL_DATA_URL);

    expect(service.data()).toBeUndefined();
    expect(service.hospitalName()).toBe('Arvind ENT Hospitals');
  });

  it('flags an error when the JSON file cannot be loaded', () => {
    const consoleError = jest.spyOn(console, 'error').mockImplementation(() => undefined);

    httpMock
      .expectOne(HOSPITAL_DATA_URL)
      .flush('Not found', { status: 404, statusText: 'Not Found' });

    expect(service.data()).toBeUndefined();
    expect(service.hasError()).toBe(true);
    expect(consoleError).toHaveBeenCalled();
  });
});
