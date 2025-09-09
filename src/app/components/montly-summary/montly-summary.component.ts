import { Component, OnInit, ElementRef, ViewChild } from '@angular/core';
import { ExpenseService, Expense } from '../../services/expense.service';
import { Auth } from '@angular/fire/auth';
import { Database } from '@angular/fire/database';
import { CommonModule } from '@angular/common';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

@Component({
  selector: 'app-monthly-summary',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './monthly-summary.component.html',
  styleUrls: ['./monthly-summary.component.css']
})
export class MonthlySummaryComponent implements OnInit {
  selectedYear: number = new Date().getFullYear();
  selectedMonth: number = new Date().getMonth() + 1;
  totalExpenses: number = 0;
  expenses: Expense[] = [];
  currency: string = '₹';
  categoryWiseExpenses: { [category: string]: number } = {};

  @ViewChild('expenseSummary') expenseSummary!: ElementRef;

  constructor(private expenseService: ExpenseService, private auth: Auth) {}

  ngOnInit() {
    this.loadMonthlyExpenses();
  }

  loadMonthlyExpenses() {
    if (this.auth.currentUser) {
      this.expenseService.getExpensesByMonth(this.auth.currentUser.uid, this.selectedYear, this.selectedMonth).subscribe(expenses => {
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

  exportAsPDF() {
    const pdf = new jsPDF();
    const element = this.expenseSummary.nativeElement;

    html2canvas(element).then(canvas => {
      const imgData = canvas.toDataURL('image/png');
      pdf.addImage(imgData, 'PNG', 10, 10, 190, 0);
      pdf.save(`Expense_Summary_${this.selectedYear}_${this.selectedMonth}.pdf`);
    });
  }

  shareOnWhatsApp() {
    let message = `🧾 *Monthly Expense Summary* 🧾\n\n📅 ${this.selectedMonth}/${this.selectedYear}\n💰 *Total Expenses:* ${this.currency}${this.totalExpenses}\n\n`;

    message += "*📌 Category-wise Breakdown:*\n";
    for (const category in this.categoryWiseExpenses) {
      message += `• ${category}: ${this.currency}${this.categoryWiseExpenses[category]}\n`;
    }

    const whatsappURL = `https://api.whatsapp.com/send?text=${encodeURIComponent(message)}`;
    window.open(whatsappURL, '_blank');
  }
}
