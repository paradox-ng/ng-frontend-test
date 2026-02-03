import { Component, Input, OnInit } from '@angular/core';
import { 
  HEALTH_INDICATOR_HEALTHY, 
  HEALTH_INDICATOR_VERY_HEALTHY, 
  HEALTH_INDICATOR_UNHEALTHY, 
  getPetHealthStatus
} from '../../contstants/constants.helper';
import { Pet } from '../../models/pet.model';
import { CommonModule } from '@angular/common';
import { MatIconModule } from "@angular/material/icon";
import {MatTooltipModule} from '@angular/material/tooltip';
import { TranslatePipe } from "../../pipes/translate/translate.pipe";

@Component({
  selector: 'app-health-indicator',
  imports: [CommonModule, MatIconModule, MatTooltipModule, TranslatePipe],
  templateUrl: './health-indicator.component.html',
  styleUrl: './health-indicator.component.scss'
})
export class HealthIndicatorComponent implements OnInit {
  readonly HEALTH_INDICATOR_HEALTHY = HEALTH_INDICATOR_HEALTHY;
  readonly HEALTH_INDICATOR_VERY_HEALTHY = HEALTH_INDICATOR_VERY_HEALTHY;
  readonly HEALTH_INDICATOR_UNHEALTHY = HEALTH_INDICATOR_UNHEALTHY;
  @Input() pet!: Pet;
  health: string = '';

  ngOnInit(): void {
    this.health = getPetHealthStatus(this.pet);
  }
}

