import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../services/auth-service';

@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-navigation',
  templateUrl: './navigation.html',
})
export class Navigation {
  private readonly auth = inject(AuthService);

  protected readonly loggedIn = this.auth.loggedIn;
  protected readonly expanded = signal(false);

  protected toggle() {
    this.expanded.update((expanded) => !expanded);
  }

  protected collapse() {
    this.expanded.set(false);
  }

  protected logout() {
    this.collapse();
    this.auth.logout();
  }
}
