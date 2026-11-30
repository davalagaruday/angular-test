import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { MOCK_HOSPITAL_DATA } from '../../../testing/hospital-data.mock';
import { NAV_LINKS } from '../../core/constants/navigation';
import { HospitalDataService } from '../../core/services/hospital-data.service';
import { FooterComponent } from './footer.component';

describe('FooterComponent', () => {
  let element: HTMLElement;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      imports: [FooterComponent],
      providers: [
        provideRouter([]),
        {
          provide: HospitalDataService,
          useValue: {
            data: signal(MOCK_HOSPITAL_DATA),
            hospitalName: signal(MOCK_HOSPITAL_DATA.name),
          },
        },
      ],
    });
    const fixture = TestBed.createComponent(FooterComponent);
    element = fixture.nativeElement;
    await fixture.whenStable();
  });

  it('renders a quick link for every section', () => {
    const links = element.querySelectorAll('nav[aria-label="Footer quick links"] a');

    expect(links.length).toBe(NAV_LINKS.length);
  });

  it('renders clickable phone and email contact links', () => {
    expect(element.querySelector('a[href^="tel:"]')?.getAttribute('href')).toBe(
      `tel:${MOCK_HOSPITAL_DATA.contact.phone}`,
    );
    expect(element.querySelector('a[href^="mailto:"]')?.getAttribute('href')).toBe(
      `mailto:${MOCK_HOSPITAL_DATA.contact.email}`,
    );
    expect(element.textContent).toContain(MOCK_HOSPITAL_DATA.contact.address);
  });

  it('shows the copyright with the current year', () => {
    const copyright = element.querySelector('.footer-bottom')!.textContent;

    expect(copyright).toContain(`© ${new Date().getFullYear()} Arvind ENT Hospitals`);
  });
});
