import { Component, input } from '@angular/core';
import { FieldTree } from '@angular/forms/signals';
import { CompanyFormModel } from '../../models/company';
import { TextField } from './text-field';

@Component({
  imports: [TextField],
  selector: 'app-company-fields',
  template: `
    <app-text-field
      fieldId="company-name"
      label="Įmonės pavadinimas"
      autocomplete="organization"
      [field]="fields().company_name"
    />
    <app-text-field
      fieldId="company-code"
      label="Įmonės kodas"
      inputmode="numeric"
      [field]="fields().company_code"
    />
    <app-text-field fieldId="company-address" label="Adresas" [field]="fields().address" />
    <app-text-field
      fieldId="company-email"
      label="Įmonės el. paštas"
      type="email"
      [field]="fields().email"
    />
    <app-text-field
      fieldId="company-phone"
      label="Įmonės telefonas"
      type="tel"
      placeholder="+37061234567"
      [field]="fields().phone"
    />
  `,
})
export class CompanyFields {
  public readonly fields = input.required<FieldTree<CompanyFormModel>>();
}
