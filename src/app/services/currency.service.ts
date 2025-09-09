import { Injectable } from "@angular/core";
import { Firestore, doc, updateDoc } from "@angular/fire/firestore";
import { Auth } from "@angular/fire/auth";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";

@Injectable({
  providedIn: "root",
})
export class CurrencyService {
  private apiKey = "YOUR_EXCHANGE_RATE_API_KEY"; // Get from https://www.exchangerate-api.com/
  private apiUrl = "https://v6.exchangerate-api.com/v6";

  constructor(private firestore: Firestore, private auth: Auth, private http: HttpClient) {}

  setCurrency(currency: string) {
    if (!this.auth.currentUser) return;
    const userRef = doc(this.firestore, "users", this.auth.currentUser.uid);
    return updateDoc(userRef, { currency });
  }

  getExchangeRate(base: string, target: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/${this.apiKey}/latest/${base}`);
  }
}
