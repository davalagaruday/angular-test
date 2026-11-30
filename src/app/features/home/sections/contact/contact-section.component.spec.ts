import { TestBed } from '@angular/core/testing';

import { MOCK_HOSPITAL_DATA } from '../../../../../testing/hospital-data.mock';
import { ContactSectionComponent } from './contact-section.component';

describe('ContactSectionComponent', () => {
  it('renders the address, phone, email and working hours', async () => {
    const fixture = TestBed.createComponent(ContactSectionComponent);
    fixture.componentRef.setInput('contact', MOCK_HOSPITAL_DATA.contact);
    await fixture.whenStable();
    const element: HTMLElement = fixture.nativeElement;
    const { address, phone, email } = MOCK_HOSPITAL_DATA.contact;

    expect(element.querySelector('address')?.textContent).toBe(address);
    expect(element.querySelector(`a[href="tel:${phone}"]`)).not.toBeNull();
    expect(element.querySelector(`a[href="mailto:${email}"]`)).not.toBeNull();
    expect(element.textContent).toContain('Mon – Sat: 9:00 AM – 8:00 PM');
    expect(element.textContent).toContain('Sunday: 10:00 AM – 2:00 PM');
  });
});
