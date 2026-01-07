import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class OrdersService {
  private URL = environment.server + 'orders';

  constructor(private http: HttpClient) { }

  createOrder(items: any[]) {
    return this.http.post(this.URL, { items });
  }

  getMyOrders() {
    return this.http.get(`${this.URL}/myorders`);
  }

  getStats() {
    return this.http.get(`${this.URL}/stats`);
  }

  getAllOrders() {
    return this.http.get(this.URL);
  }

  updateStatus(id: string, status: string) {
    return this.http.put(`${this.URL}/${id}`, { estado: status });
  }
}