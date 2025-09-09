import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { destroyPlatform } from '@angular/core';
import { AppComponent } from './app/app.component';
import { routes } from './app/app.routes';
import { provideAuth, getAuth } from '@angular/fire/auth';
import { provideDatabase, getDatabase } from '@angular/fire/database';
import { provideFirebaseApp, initializeApp } from '@angular/fire/app';
import { environment } from './environments/environment';
import { provideAnimations } from '@angular/platform-browser/animations';

destroyPlatform(); // Prevent NG0400 error

bootstrapApplication(AppComponent, {
  providers: [
    provideRouter(routes),
    provideAnimations(),
  provideFirebaseApp(() => initializeApp(environment.firebase)),
  provideAuth(() => getAuth()),
  provideDatabase(() => getDatabase())
  ]
}).catch(err => console.error(err));
