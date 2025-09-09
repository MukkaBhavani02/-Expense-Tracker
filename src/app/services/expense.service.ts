import { Injectable } from '@angular/core';
import { Auth } from '@angular/fire/auth';
import { Database, ref, set, push, get, remove, onValue } from '@angular/fire/database';
import { Observable } from 'rxjs';

export interface Expense {
  id?: string;
  amount: number;
  category: string;
  date: string; // Store as YYYY-MM-DD
  description: string;
}

@Injectable({
  providedIn: 'root'
})
export class ExpenseService {
  constructor(private db: Database, private auth: Auth) {}

  // ✅ Retrieve Budget from Firebase
  async getBudget(): Promise<number> {
    const user = this.auth.currentUser;
    if (!user) return 0;

    const budgetRef = ref(this.db, `users/${user.uid}/budget`);
    const snapshot = await get(budgetRef);
    return snapshot.exists() ? snapshot.val() : 0;
  }

  // ✅ Store Budget Limit in Firebase
  async setBudget(amount: number): Promise<void> {
    const user = this.auth.currentUser;
    if (!user) return;

    const budgetRef = ref(this.db, `users/${user.uid}/budget`);
    await set(budgetRef, amount);
  }

  // ✅ Add Expense to Firebase
  addExpense(expense: Expense) {
    if (this.auth.currentUser) {
      const userId = this.auth.currentUser.uid;
      const expenseRef = ref(this.db, `users/${userId}/expenses`);
      const newExpenseRef = push(expenseRef);
      set(newExpenseRef, { ...expense, id: newExpenseRef.key });
    }
  }

  // ✅ Retrieve Expenses for a Specific Month
  getExpensesByMonth(year: number, month: number): Observable<Expense[]> {
    return new Observable(observer => {
      const user = this.auth.currentUser;
      if (!user) return;
      
      const expensesRef = ref(this.db, `users/${user.uid}/expenses`);
      onValue(expensesRef, snapshot => {
        const data = snapshot.val();
        if (data) {
          const expenses = Object.values(data) as Expense[];
          const filteredExpenses = expenses.filter(expense => {
            const expenseDate = new Date(expense.date);
            return expenseDate.getFullYear() === year && expenseDate.getMonth() + 1 === month;
          });
          observer.next(filteredExpenses);
        } else {
          observer.next([]);
        }
      });
    });
  }

  // ✅ Calculate Total Expenses for Budget Alerts
  async getTotalExpenses(): Promise<number> {
    const user = this.auth.currentUser;
    if (!user) return 0;

    const expensesRef = ref(this.db, `users/${user.uid}/expenses`);
    const snapshot = await get(expensesRef);
    if (snapshot.exists()) {
      const expenses = Object.values(snapshot.val()) as Expense[];
      return expenses.reduce((sum, expense) => sum + expense.amount, 0);
    }
    return 0;
  }

  // ✅ Delete an Expense
  async deleteExpense(expenseId: string): Promise<void> {
    const user = this.auth.currentUser;
    if (!user) return;

    const expenseRef = ref(this.db, `users/${user.uid}/expenses/${expenseId}`);
    await remove(expenseRef);
  }
}
