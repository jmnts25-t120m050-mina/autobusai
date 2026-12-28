import { Component } from '@angular/core';

@Component({
  selector: 'app-spinner',
  template: `
    <span class="spinner-border spinner-border-sm float-end" role="status">
      <span class="visually-hidden">Kraunama…</span>
    </span>
  `,
})
export class Spinner {}
