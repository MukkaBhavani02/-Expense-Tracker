import { Component, OnInit } from '@angular/core';
import { ExpenseService, Expense } from '../../services/expense.service';
import { Auth } from '@angular/fire/auth';
import { CommonModule } from '@angular/common';
import * as XLSX from 'xlsx';
import { saveAs } from 'file-saver';
import jsPDF from 'jspdf';
import 'jspdf-autotable';

@Component({
  selector: 'app-expense-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './expense-list.component.html',
  styleUrls: ['./expense-list.component.css']
})
export class ExpenseListComponent implements OnInit {
  expenses: Expense[] = [];
  filteredExpenses: Expense[] = [];
  startDate: string = '';
  endDate: string = '';

  constructor(private expenseService: ExpenseService, private auth: Auth) {}

  ngOnInit() {
    if (this.auth.currentUser) {
      this.expenseService.getExpenses(this.auth.currentUser.uid).subscribe(data => {
        this.expenses = data;
        this.filteredExpenses = data; // Default: show all expenses
      });
    }
  }

  filterByDate() {
    if (this.startDate && this.endDate) {
      this.filteredExpenses = this.expenses.filter(expense =>
        expense.date >= this.startDate && expense.date <= this.endDate
      );
    }
  }

  exportToCSV() {
    const worksheet = XLSX.utils.json_to_sheet(this.filteredExpenses);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Expenses');
    const excelBuffer = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
    const data = new Blob([excelBuffer], { type: 'application/octet-stream' });
    saveAs(data, 'expenses.xlsx');
  }

  exportToPDF() {
    const doc = new jsPDF();
    doc.text('Expense Report', 20, 10);
    (doc as any).autoTable({
      head: [['Date', 'Category', 'Amount', 'Description']],
      body: this.filteredExpenses.map(exp => [exp.date, exp.category, exp.amount, exp.description])
    });
    doc.save('expenses.pdf');
  }
}
