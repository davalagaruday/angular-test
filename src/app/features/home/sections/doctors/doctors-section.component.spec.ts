import { TestBed } from '@angular/core/testing';

import { MOCK_HOSPITAL_DATA } from '../../../../../testing/hospital-data.mock';
import { DoctorsSectionComponent, getInitials } from './doctors-section.component';

describe('DoctorsSectionComponent', () => {
  it('renders a card per doctor with name, specialization and experience', async () => {
    const fixture = TestBed.createComponent(DoctorsSectionComponent);
    fixture.componentRef.setInput('doctors', MOCK_HOSPITAL_DATA.doctors);
    await fixture.whenStable();

    const cards = (fixture.nativeElement as HTMLElement).querySelectorAll('.doctor-card');
    expect(cards.length).toBe(3);
    expect(cards[0].textContent).toContain('Dr. Arvind Kumar');
    expect(cards[0].textContent).toContain('Senior ENT Surgeon');
    expect(cards[0].textContent).toContain('18+ Years Experience');
    expect(cards[0].querySelector('.doctor-avatar')?.textContent?.trim()).toBe('AK');
  });

  describe('getInitials', () => {
    it.each([
      ['Dr. Priya Sharma', 'PS'],
      ['dr rahul mehta', 'RM'],
      ['Arvind Kumar', 'AK'],
    ])('returns initials for "%s" without the Dr. prefix', (name, initials) => {
      expect(getInitials(name)).toBe(initials);
    });
  });
});
