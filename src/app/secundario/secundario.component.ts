import { Component, computed, Signal } from '@angular/core';
import { PostsService, Post } from '../services/posts.service';

@Component({
  selector: 'app-secundario',
  standalone: true,
  imports: [],
  templateUrl: './secundario.component.html',
  styleUrl: './secundario.component.css'
})
export class SecundarioComponent {

  posts: Signal<Post[]>;
  
  totalCaracteres: Signal<number>;

  constructor(private servicio: PostsService) {
    this.posts = this.servicio.posts;

    this.totalCaracteres = computed(() => {
      return this.posts().reduce((acc, post) => acc + post.title.length, 0);
    });
  }
}