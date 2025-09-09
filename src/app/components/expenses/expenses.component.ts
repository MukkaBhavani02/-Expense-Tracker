import { Component, OnInit } from "@angular/core";
import { Firestore, collectionData, collection } from "@angular/fire/firestore";
import { CurrencyService } from "../../services/currency.service";
import { Observable } from "rxjs";

interface Expense {
  id: string;
  amount: number;
  category: string;
  date: string;
  description: string;
  currency: string;
}

@Component({
  selector: "app-expenses",
  templateUrl: "./expenses.component.html",
  styleUrls: ["./expenses.component.css"],
})
export class ExpensesComponent implements OnInit {
  expenses$: Observable<Expense[]>;
  convertedExpenses: Expense[] = [];
  selectedCurrency = "USD";
  conversionRates: any = {};

  constructor(private firestore: Firestore, private currencyService: CurrencyService) {
    const expensesCollection = collection(this.firestore, "expenses");
    this.expenses$ = collectionData(expensesCollection, { idField: "id" });
  }

  ngOnInit() {
    this.expenses$.subscribe((expenses) => {
      this.convertedExpenses = expenses;
      this.convertCurrency();
    });

    this.currencyService.getExchangeRate("USD", this.selectedCurrency).subscribe((data) => {
      this.conversionRates = data.conversion_rates;
      this.convertCurrency();
    });
  }

  convertCurrency() {
    this.convertedExpenses = this.convertedExpenses.map((expense) => ({
      ...expense,
      amount: (expense.amount * (this.conversionRates[expense.currency] || 1)).toFixed(2),
    }));
  }
}
