import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AutoService } from './services/auto.service';
import { Auto } from './interfaces/auto';

@Component({
  selector: 'app-auto-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './auto-detail.html',
  styleUrls: ['./auto-detail.css']
})
export class AutoDetail implements OnInit {
  auto: Auto | undefined;

  constructor(private route: ActivatedRoute, private autoService: AutoService) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.auto = this.autoService.getAutoById(id);
  }

  reserver(): void {
    if (this.auto && this.auto.availability > 0) {
      // Logique de réservation ici
      alert(`Réservation effectuée pour ${this.auto.brand} ${this.auto.model}`);
      // Vous pouvez ajouter ici la logique pour gérer la réservation
    }
  }
}
