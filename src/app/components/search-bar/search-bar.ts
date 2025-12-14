import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface SortOption {
  value: string;
  label: string;
  icon: string;
}

@Component({
  selector: 'app-search-bar',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './search-bar.html',
  styleUrls: ['./search-bar.css']
})
export class SearchBarComponent {
  @Output() searchChange = new EventEmitter<string>();
  @Output() sortChange = new EventEmitter<string>();

  searchQuery: string = '';
  sortBy: string = 'name';

  sortOptions: SortOption[] = [
    { value: 'name', label: 'Nom', icon: 'fas fa-sort-alpha-down' },
    { value: 'price-asc', label: 'Prix croissant', icon: 'fas fa-sort-amount-down' },
    { value: 'price-desc', label: 'Prix décroissant', icon: 'fas fa-sort-amount-up' }
  ];

  onSearch(): void {
    this.searchChange.emit(this.searchQuery);
  }

  onSort(value: string): void {
    this.sortBy = value;
    this.sortChange.emit(value);
  }
}


