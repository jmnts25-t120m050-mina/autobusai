import { Component, input } from '@angular/core';
import { FieldTree } from '@angular/forms/signals';
import { EmployeeFormModel } from '../../models/employee';
import { TextField } from './text-field';

@Component({
  imports: [TextField],
  selector: 'app-employee-fields',
  template: `
    <app-text-field
      fieldId="first-name"
      label="Vardas"
      autocomplete="given-name"
      [field]="fields().first_name"
    />
    <app-text-field
      fieldId="last-name"
      label="Pavardė"
      autocomplete="family-name"
      [field]="fields().last_name"
    />
    <app-text-field
      fieldId="phone"
      label="Telefonas"
      type="tel"
      autocomplete="tel"
      placeholder="+37061234567"
      [field]="fields().phone"
    />
  `,
})
export class EmployeeFields {
  public readonly fields = input.required<FieldTree<EmployeeFormModel>>();
}
