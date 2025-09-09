import { Component, OnInit } from '@angular/core';
import { ExpenseService, Expense } from '../../services/expense.service';
import { AuthService } from '../../services/auth.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  totalExpenses: number = 0;
  budget: number = 5000; // Example budget
  percentageSpent: number = 0;

  constructor(private expenseService: ExpenseService, private authService: AuthService) {}

  ngOnInit() {
    this.authService.getUser().subscribe(user => {
      if (user) {
        this.expenseService.getExpenses(user.uid).subscribe(expenses => {
          this.totalExpenses = expenses.reduce((sum, expense) => sum + expense.amount, 0);
          this.percentageSpent = (this.totalExpenses / this.budget) * 100;
        });
      }
    });
  }
}
