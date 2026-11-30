import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { MOCK_HOSPITAL_DATA } from '../../../testing/hospital-data.mock';
import { HospitalData } from '../../core/models/hospital.model';
import { HospitalDataService } from '../../core/services/hospital-data.service';
import { HomeComponent } from './home.component';

describe('HomeComponent', () => {
  const data = signal<HospitalData | undefined>(undefined);
  const hasError = signal(false);

  async function render(): Promise<HTMLElement> {
    const fixture = TestBed.createComponent(HomeComponent);
    await fixture.whenStable();
    return fixture.nativeElement;
  }

  beforeEach(() => {
    data.set(undefined);
    hasError.set(false);
    TestBed.configureTestingModule({
      imports: [HomeComponent],
      providers: [provideRouter([]), { provide: HospitalDataService, useValue: { data, hasError } }],
    });
  });

  it('shows a loading indicator while the data is loading', async () => {
    const element = await render();

    expect(element.querySelector('[role="status"]')).not.toBeNull();
    expect(element.querySelector('app-hero-section')).toBeNull();
  });

  it('shows an error message when the data fails to load', async () => {
    hasError.set(true);

    const element = await render();

    expect(element.querySelector('[role="alert"]')?.textContent).toContain('something went wrong');
  });

  it('renders every home page section once the data is loaded', async () => {
    data.set(MOCK_HOSPITAL_DATA);

    const element = await render();

    for (const id of ['home', 'about', 'services', 'doctors', 'contact']) {
      expect(element.querySelector(`section#${id}`)).not.toBeNull();
    }
  });
});
