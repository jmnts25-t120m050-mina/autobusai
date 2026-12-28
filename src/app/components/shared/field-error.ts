import { Component, computed, input } from '@angular/core';
import { FieldTree } from '@angular/forms/signals';

/** Pirmoji lauko klaida, rodoma palietus lauką. */
@Component({
  selector: 'app-field-error',
  template: `
    @if (message(); as message) {
      <div class="text-danger small mt-1" [id]="errorId()">{{ message }}</div>
    }
  `,
})
export class FieldError {
  public readonly field = input.required<FieldTree<string>>();
  public readonly errorId = input.required<string>();

  protected readonly message = computed(() => {
    const state = this.field()();
    return state.touched() ? state.errors()[0]?.message : undefined;
  });
}
