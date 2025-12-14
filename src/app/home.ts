import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Auto } from './interfaces/auto';
import { AutoService } from './services/auto.service';
import { SearchBarComponent } from './components/search-bar/search-bar';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, SearchBarComponent],
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class Home implements OnInit {
  allAutos: Auto[] = []; // Liste complète et non modifiée
  filteredAutos: Auto[] = []; // Liste affichée

  constructor(private autoService: AutoService, private router: Router) {}

  ngOnInit(): void {
    this.allAutos = this.autoService.getAutos();
    this.filteredAutos = [...this.allAutos]; // Au début, on affiche tout
  }

  handleSearch(query: string): void {
    const normalizedQuery = query.toLowerCase().trim();
    this.filteredAutos = this.allAutos.filter(auto =>
      `${auto.brand} ${auto.model}`.toLowerCase().includes(normalizedQuery)
    );
  }

  handleSort(sortBy: string): void {
    this.filteredAutos = [...this.filteredAutos].sort((a, b) => {
      switch (sortBy) {
        case 'price-asc':
          return a.price - b.price;
        case 'price-desc':
          return b.price - a.price;
        case 'name':
        default:
          return (a.brand + a.model).localeCompare(b.brand + b.model);
      }
    });
  }

  showDetails(auto: Auto): void {
    this.router.navigate(['/auto', auto.id]);
  }
}
