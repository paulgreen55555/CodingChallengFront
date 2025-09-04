import { Component } from '@angular/core';
import { PostListComponent } from "./post-list/post-list";
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, PostListComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})

export class App {}

