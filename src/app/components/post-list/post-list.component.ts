import { Component, signal, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-post-list',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './post-list.component.html',
  styleUrl: './post-list.component.css'
})

export class PostListComponent {
  posts = signal<any[]>([]);
  currentPage = signal(1);
  pageSize = 10;
  totalPages = signal(1);
  searchTerm = signal('');

  constructor(private http: HttpClient) {
    this.loadPosts();

    effect(() => {
      this.loadPosts(this.currentPage(), this.searchTerm());
    });
  }

  loadPosts(page: number = 1, search: string = '') {
    const url = `http://localhost:5170/api/posts?page=${page}&pageSize=${this.pageSize}&search=${encodeURIComponent(search)}`;

    this.http.get<{
      page: number;
      pageSize: number;
      totalItems: number;
      totalPages: number;
      data: any[]
    }>(url).subscribe(response => {
      const cleanData = response.data.filter((post: any) => post != null);
      this.posts.set(cleanData);
      this.currentPage.set(response.page);
      this.totalPages.set(response.totalPages);
    });
  }

  goToPage(page: number) {
    if (page >= 1 && page <= this.totalPages()) {
      this.loadPosts(page);
    }
  }
}
