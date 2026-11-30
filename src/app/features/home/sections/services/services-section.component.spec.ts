import { TestBed } from '@angular/core/testing';

import { MOCK_HOSPITAL_DATA } from '../../../../../testing/hospital-data.mock';
import { ServicesSectionComponent } from './services-section.component';

describe('ServicesSectionComponent', () => {
  it('renders a card for each service', async () => {
    const fixture = TestBed.createComponent(ServicesSectionComponent);
    fixture.componentRef.setInput('services', MOCK_HOSPITAL_DATA.services);
    await fixture.whenStable();

    const names = Array.from(
      (fixture.nativeElement as HTMLElement).querySelectorAll('.ent-card h3'),
    ).map((heading) => heading.textContent);

    expect(names).toEqual(['Ear Treatment', 'Nose Treatment', 'Throat Treatment']);
  });
});
