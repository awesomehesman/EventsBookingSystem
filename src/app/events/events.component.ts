import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface EventItem {
  id: number;
  title: string;
  date: string;
  time: string;
  status: string;
  price: number;
  spaces: number;
  image: string;
  category: string;
  subcategory: string;
  days: number; // <-- Add this line
}

@Component({
  selector: 'app-events',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './events.component.html',
  styleUrls: ['./events.component.scss'],
})
export class EventsComponent {
  categories: string[] = ['Music', 'Comedy', 'Exhibitions'];
  subcategoriesMap: { [key: string]: string[] } = {
    Music: ['Jazz', 'Rock', 'Classical'],
    Comedy: ['Stand-up', 'Improv'],
    Exhibitions: ['Art', 'Science', 'Tech'],
  };

  selectedCategory: string = 'Music';
  selectedSubcategory: string = '';

  events: EventItem[] = [
    {
      id: 1,
      title: 'Ping Pong',
      date: '2025-08-12',
      time: '14:00',
      status: 'Demo',
      price: 250,
      spaces: 5,
      image: 'https://via.placeholder.com/100x100?text=Ping+Pong',
      category: 'Music',
      subcategory: 'Jazz',
      days: 5 // <-- Add this line
    },
    {
      id: 2,
      title: 'Zombie Chase',
      date: '2025-08-15',
      time: '16:30',
      status: 'Demo',
      price: 250,
      spaces: 8,
      image: 'https://via.placeholder.com/100x100?text=Zombie+Chase',
      category: 'Comedy',
      subcategory: 'Stand-up',
      days: 5 // <-- Add this line
    }
  ];

  showPopup = false;

  newEvent: EventItem = this.getEmptyEvent();

  getEmptyEvent(): EventItem {
    return {
      id: 0,
      title: '',
      date: '',
      time: '',
      status: 'Upcoming',
      price: 0,
      spaces: 0,
      image: '',
      category: this.selectedCategory,
      subcategory: this.selectedSubcategory,
      days: 1 // <-- Add this line
    };
  }

  get filteredEvents(): EventItem[] {
    return this.events.filter(e => e.category === this.selectedCategory);
  }

  setCategory(cat: string) {
    this.selectedCategory = cat;
    this.selectedSubcategory = '';
  }

  addEvent() {
    if (!this.newEvent.title || !this.newEvent.date || !this.newEvent.time || !this.newEvent.status || !this.newEvent.image || !this.newEvent.subcategory) return;

    const eventToAdd: EventItem = {
      ...this.newEvent,
      id: Date.now(),
      category: this.selectedCategory,
      subcategory: this.selectedSubcategory
    };

    this.events.push(eventToAdd);
    this.newEvent = this.getEmptyEvent();
    this.showPopup = false;
  }

  editEvent(event: EventItem) {
    this.newEvent = { ...event };
    this.selectedCategory = event.category;
    this.selectedSubcategory = event.subcategory;
    this.showPopup = true;
    this.events = this.events.filter(e => e.id !== event.id);
  }
}
