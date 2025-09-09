import { Component } from '@angular/core';
import { ExpenseService, Expense } from '../../services/expense.service';
import { Auth } from '@angular/fire/auth';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-expense',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './add-expense.component.html',
  styleUrls: ['./add-expense.component.css']
})
export class AddExpenseComponent {
  amount!: number;
  category!: string;
  description!: string;
  date!: string;
  recurring: boolean = false;
  recurrencePeriod: 'daily' | 'weekly' | 'monthly' = 'monthly';

  constructor(private expenseService: ExpenseService, private auth: Auth, private router: Router) {}

  addExpense() {
    if (!this.auth.currentUser) return;

    const expense: Expense = {
      amount: this.amount,
      category: this.category,
      description: this.description,
      date: this.date,
      userId: this.auth.currentUser.uid,
      recurring: this.recurring,
      recurrencePeriod: this.recurring ? this.recurrencePeriod : undefined
    };

    this.expenseService.addExpense(expense).then(() => {
      alert('Expense Added!');
      this.router.navigate(['/expense-list']);
    });
  }
}
