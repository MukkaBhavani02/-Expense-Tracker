import { Component, OnInit } from '@angular/core';
import { ExpenseService, Expense } from '../../services/expense.service';
import { Auth } from '@angular/fire/auth';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-daily-summary',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './daily-summary.component.html',
  styleUrls: ['./daily-summary.component.css']
})
export class DailySummaryComponent implements OnInit {
  selectedDate: string = new Date().toISOString().split('T')[0]; // Default to today
  totalExpenses: number = 0;
  expenses: Expense[] = [];
  currency: string = '₹';
  categoryWiseExpenses: { [category: string]: number } = {};

  constructor(private expenseService: ExpenseService, private auth: Auth) {}

  ngOnInit() {
    this.loadDailyExpenses();
  }

  loadDailyExpenses() {
    if (this.auth.currentUser) {
      this.expenseService.getExpensesByDate(this.auth.currentUser.uid, this.selectedDate).subscribe(expenses => {
        this.expenses = expenses;
        this.totalExpenses = expenses.reduce((sum, expense) => sum + expense.amount, 0);
        this.calculateCategoryWiseExpenses();
      });
    }
  }

  calculateCategoryWiseExpenses() {
    this.categoryWiseExpenses = {};
    this.expenses.forEach(expense => {
      if (!this.categoryWiseExpenses[expense.category]) {
        this.categoryWiseExpenses[expense.category] = 0;
      }
      this.categoryWiseExpenses[expense.category] += expense.amount;
    });
  }

  shareOnWhatsApp() {
    let message = `🧾 *Expense Summary* 🧾\n\n📅 Date: ${this.selectedDate}\n💰 Total Expenses: ${this.currency}${this.totalExpenses}\n\n`;

    message += "*Category-wise Breakdown:*\n";
    for (const category in this.categoryWiseExpenses) {
      message += `📌 ${category}: ${this.currency}${this.categoryWiseExpenses[category]}\n`;
    }

    const whatsappURL = `https://api.whatsapp.com/send?text=${encodeURIComponent(message)}`;
    window.open(whatsappURL, '_blank');
  }
}
