import { Component, computed, input } from '@angular/core';
import { FieldTree, FormField } from '@angular/forms/signals';
import { FieldError } from './field-error';

@Component({
  imports: [FormField, FieldError],
  selector: 'app-text-field',
  template: `
    <div class="mb-3">
      <label class="form-label" [class.required]="field()().required()" [for]="fieldId()">{{
        label()
      }}</label>
      <input
        class="form-control"
        [id]="fieldId()"
        [type]="type()"
        [class.is-invalid]="invalid()"
        [attr.autocomplete]="autocomplete()"
        [attr.inputmode]="inputmode()"
        [attr.placeholder]="placeholder()"
        [attr.aria-invalid]="invalid()"
        [attr.aria-describedby]="invalid() ? errorId() : null"
        [formField]="field()"
      />
      <app-field-error [field]="field()" [errorId]="errorId()" />
    </div>
  `,
})
export class TextField {
  public readonly field = input.required<FieldTree<string>>();
  public readonly fieldId = input.required<string>();
  public readonly label = input.required<string>();
  public readonly type = input<'text' | 'email' | 'tel' | 'password'>('text');
  public readonly autocomplete = input<string>();
  public readonly inputmode = input<string>();
  public readonly placeholder = input<string>();

  protected readonly errorId = computed(() => `${this.fieldId()}-error`);
  protected readonly invalid = computed(() => {
    const state = this.field()();
    return state.touched() && state.invalid();
  });
}
