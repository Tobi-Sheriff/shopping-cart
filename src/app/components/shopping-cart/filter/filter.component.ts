import { Component, OnInit, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-filter',
  templateUrl: './filter.component.html',
  styleUrls: ['./filter.component.css']
})
export class FilterComponent implements OnInit {
  @Output() filtered = new EventEmitter<{from: number, to: number}>();
  filterEventFrom: number = 0;
  filterEventTo: number = 0;

  constructor() { }

  ngOnInit(): void {
  }

  filterByPrice() {
    this.filtered.emit({
      from: Number(this.filterEventFrom),
      to: Number(this.filterEventTo)
    });
  }
}
