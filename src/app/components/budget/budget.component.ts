import { Component, OnInit } from '@angular/core';
import { ExpenseService } from '../../services/expense.service';
import { NotificationService } from '../../services/notification.service';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-budget',
  standalone: true,
  imports: [CommonModule, FormsModule, MatSnackBarModule],
  templateUrl: './budget.component.html',
  styleUrls: ['./budget.component.css']
})
export class BudgetComponent implements OnInit {
  budget: number = 0;
  totalExpenses: number = 0;

  constructor(
    private expenseService: ExpenseService, 
    private notificationService: NotificationService,
    private snackBar: MatSnackBar
  ) {}

  async ngOnInit() {
    await this.loadBudgetAndExpenses();
    await this.notificationService.requestPermission(); // Request notification permission
    this.notificationService.listenForMessages(); // Listen for messages
  }

  async loadBudgetAndExpenses() {
    this.budget = await this.expenseService.getBudget();
    this.totalExpenses = await this.expenseService.getTotalExpenses();
    this.checkBudget();
  }

  async saveBudget() {
    if (this.budget <= 0 || isNaN(this.budget)) {
      this.showNotification('⚠️ Please enter a valid budget amount.');
      return;
    }
    await this.expenseService.setBudget(this.budget);
    this.showNotification(`✅ Budget set to ₹${this.budget}`);
    this.checkBudget();
  }

  checkBudget() {
    if (this.totalExpenses >= this.budget) {
      this.showNotification(`🚨 Budget exceeded! You've spent ₹${this.totalExpenses} of ₹${this.budget}.`);
      this.sendPushNotification("🚨 Budget Alert!", `You have exceeded your budget of ₹${this.budget}.`);
    } else if (this.totalExpenses >= this.budget * 0.9) {
      this.showNotification(`⚠️ Warning! You've spent 90% of your budget.`);
      this.sendPushNotification("⚠️ Budget Warning!", "You have spent 90% of your budget.");
    }
  }

  sendPushNotification(title: string, body: string) {
    const message = {
      notification: { title, body },
      to: "FCM_DEVICE_TOKEN"
    };
    fetch('https://fcm.googleapis.com/fcm/send', {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "key=YOUR_SERVER_KEY"
      },
      body: JSON.stringify(message)
    });
  }

  showNotification(message: string) {
    this.snackBar.open(message, 'Close', {
      duration: 5000,
      horizontalPosition: 'right',
      verticalPosition: 'top',
      panelClass: ['budget-alert']
    });
  }
}
