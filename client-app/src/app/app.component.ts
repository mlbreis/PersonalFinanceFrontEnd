import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

type TransactionType = 'Receita' | 'Despesa';

interface Transaction {
  category: string;
  description: string;
  amount: number;
  dueDate: string;
  type: TransactionType;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  login = { email: 'maria@financas.local', password: '123456' };
  user = { id: '5f6e0664-5071-4c37-8296-2489af7b0794', name: 'Maria Silva' };
  transaction: Transaction = {
    category: 'Lazer',
    description: 'Streaming',
    amount: 59.9,
    dueDate: new Date().toISOString().substring(0, 10),
    type: 'Despesa'
  };

  transactions: Transaction[] = [
    { category: 'Salario', description: 'Pagamento mensal', amount: 6500, dueDate: new Date().toISOString().substring(0, 10), type: 'Receita' },
    { category: 'Moradia', description: 'Aluguel', amount: 1800, dueDate: new Date().toISOString().substring(0, 10), type: 'Despesa' }
  ];

  addTransaction(): void {
    this.transactions = [this.transaction, ...this.transactions];
    this.transaction = {
      category: '',
      description: '',
      amount: 0,
      dueDate: new Date().toISOString().substring(0, 10),
      type: 'Despesa'
    };
  }
}
