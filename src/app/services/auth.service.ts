import { Injectable } from '@angular/core';
import { Auth, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, User as FirebaseUser } from '@angular/fire/auth';
import { Router } from '@angular/router';
import { BehaviorSubject } from 'rxjs';
import { User } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private userSubject = new BehaviorSubject<User | null>(null);
  user$ = this.userSubject.asObservable();

  constructor(private auth: Auth, private router: Router) {
    this.auth.onAuthStateChanged(user => this.userSubject.next(this.mapFirebaseUser(user)));
  }

  register(email: string, password: string) {
    return createUserWithEmailAndPassword(this.auth, email, password).then(userCredential => {
      this.userSubject.next(this.mapFirebaseUser(userCredential.user));
      this.router.navigate(['/login']);
    });
  }

  login(email: string, password: string) {
    return signInWithEmailAndPassword(this.auth, email, password).then(userCredential => {
      this.userSubject.next(this.mapFirebaseUser(userCredential.user));
      this.router.navigate(['/profile']);
    });
  }
  private mapFirebaseUser(user: FirebaseUser | null): User | null {
    if (!user) return null;
    return {
      uid: user.uid,
      email: user.email || '',
      displayName: user.displayName || undefined,
      photoURL: user.photoURL || undefined
    };
  }

  logout() {
    return signOut(this.auth).then(() => {
      this.userSubject.next(null);
      this.router.navigate(['/login']);
    });
  }
}
