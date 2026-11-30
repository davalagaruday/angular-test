import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { MOCK_HOSPITAL_DATA } from '../../../../../testing/hospital-data.mock';
import { HeroSectionComponent } from './hero-section.component';

describe('HeroSectionComponent', () => {
  let element: HTMLElement;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      imports: [HeroSectionComponent],
      providers: [provideRouter([])],
    });
    const fixture = TestBed.createComponent(HeroSectionComponent);
    fixture.componentRef.setInput('content', MOCK_HOSPITAL_DATA.hero);
    element = fixture.nativeElement;
    await fixture.whenStable();
  });

  it('renders the title, subtitle and highlights', () => {
    expect(element.querySelector('h1')?.textContent).toBe(MOCK_HOSPITAL_DATA.hero.title);
    expect(element.textContent).toContain(MOCK_HOSPITAL_DATA.hero.subtitle);
    expect(element.querySelectorAll('.hero-card li').length).toBe(
      MOCK_HOSPITAL_DATA.hero.highlights.length,
    );
  });

  it('links the "Book Appointment" button to the contact section', () => {
    const cta = Array.from(element.querySelectorAll('a')).find((link) =>
      link.textContent?.includes('Book Appointment'),
    );

    expect(cta?.getAttribute('href')).toBe('/#contact');
  });
});
