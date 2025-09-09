import { Component } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Observable } from 'rxjs';
import { User } from '../../models/user.model'; // Ensure User model exists

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent {
  user$!: Observable<User | null>; // Declare with definite assignment (!)
  selectedCurrency: string = 'USD';
  currencies: string[] = ['USD', 'EUR', 'INR', 'GBP'];

  constructor(private authService: AuthService) {
    this.user$ = this.authService.user$; // ✅ Initialize inside constructor
  }

  logout() {
    this.authService.logout();
  }

  updateCurrency() {
    console.log("Currency updated:", this.selectedCurrency);
  }
}
