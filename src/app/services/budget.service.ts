import { Injectable } from '@angular/core';
import { Database, ref, set, onValue } from '@angular/fire/database';
import { Auth } from '@angular/fire/auth';

@Injectable({ providedIn: 'root' })
export class BudgetService {
  constructor(private db: Database, private auth: Auth) {}

  setBudget(limit: number) {
    const userId = this.auth.currentUser?.uid;
    if (userId) {
      return set(ref(this.db, `budget/${userId}`), { limit });
    }
  }

  getBudget(callback: (limit: number) => void) {
    const userId = this.auth.currentUser?.uid;
    if (userId) {
      const budgetRef = ref(this.db, `budget/${userId}`);
      onValue(budgetRef, (snapshot) => {
        callback(snapshot.val()?.limit || 0);
      });
    }
  }
}
