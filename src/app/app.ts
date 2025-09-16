import { Component } from '@angular/core';
import { PostListComponent } from "./components/post-list/post-list.component";
import { CommonModule } from '@angular/common';
import { Header } from "./components/header/header";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, PostListComponent, Header],
  templateUrl: './app.html',
  styleUrl: './app.css'
})

export class App {}

