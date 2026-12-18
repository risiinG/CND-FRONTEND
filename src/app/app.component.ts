import { Component, OnInit } from '@angular/core';
import { KeycloakService } from 'keycloak-angular';
import { KeycloakProfile } from 'keycloak-js';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent implements OnInit {
  title = 'cnd-project-front';
  public profile!: KeycloakProfile | null;

  constructor(private keycloakService: KeycloakService) {}

  async ngOnInit(): Promise<void> {
    if (await this.keycloakService.isLoggedIn()) {
      try {
        this.profile = await this.keycloakService.loadUserProfile();
      } catch (error) {
        console.error('Error loading user profile', error);
        this.profile = null;
      }
    } else {
      this.profile = null;
    }
  }

  async handleLogin(): Promise<void> {
    try {
      await this.keycloakService.login({
        redirectUri: window.location.origin,
      });
    } catch (error) {
      console.error('Login failed', error);
    }
  }

  handleLogout(): void {
    this.keycloakService.logout(window.location.origin);
  }

  async changePassword(): Promise<void> {
    try {
      const keycloakUrl = (await this.keycloakService.getKeycloakInstance()).createAccountUrl();
      window.location.href = keycloakUrl;
    } catch (error) {
      console.error('Failed to redirect to account management page', error);
    }
  }
 
}
