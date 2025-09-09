import { Component, OnInit } from '@angular/core';
import { ExpenseService, Expense } from '../../services/expense.service';
import { AuthService } from '../../services/auth.service';
import { ChartOptions, ChartType } from 'chart.js';
import { Label, SingleDataSet } from 'ng2-charts';

@Component({
  selector: 'app-reports',
  standalone: true,
  templateUrl: './reports.component.html',
  styleUrls: ['./reports.component.css']
})
export class ReportsComponent implements OnInit {
  categoryLabels: Label[] = [];
  categoryData: SingleDataSet = [];
  chartType: ChartType = 'pie';

  constructor(private expenseService: ExpenseService, private authService: AuthService) {}

  ngOnInit() {
    this.authService.getUser().subscribe(user => {
      if (user) {
        this.expenseService.getExpenses(user.uid).subscribe(expenses => {
          this.generateChart(expenses);
        });
      }
    });
  }

  generateChart(expenses: Expense[]) {
    const categoryMap: { [key: string]: number } = {};

    expenses.forEach(expense => {
      categoryMap[expense.category] = (categoryMap[expense.category] || 0) + expense.amount;
    });

    this.categoryLabels = Object.keys(categoryMap);
    this.categoryData = Object.values(categoryMap);
  }
}
