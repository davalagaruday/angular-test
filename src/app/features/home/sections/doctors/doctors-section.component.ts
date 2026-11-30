import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

import { Doctor } from '../../../../core/models/hospital.model';

export function getInitials(name: string): string {
  return name
    .replace(/^Dr\.?\s+/i, '')
    .split(/\s+/)
    .map((part) => part.charAt(0).toUpperCase())
    .join('');
}

@Component({
  selector: 'app-doctors-section',
  templateUrl: './doctors-section.component.html',
  styleUrl: './doctors-section.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DoctorsSectionComponent {
  readonly doctors = input.required<Doctor[]>();

  protected readonly doctorCards = computed(() =>
    this.doctors().map((doctor) => ({ ...doctor, initials: getInitials(doctor.name) })),
  );
}
