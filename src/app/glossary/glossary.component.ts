import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-glossary',
  standalone: false,
  templateUrl: './glossary.component.html',
  styleUrl: './glossary.component.scss',
})
export class GlossaryComponent {
  glossary: any[] = [];
  loading = true;
  error: string | null = null;
  baseUrl: string =
    'https://glossaryserver-production.up.railway.app/api/glossary';

  constructor(private http: HttpClient, private route: ActivatedRoute) {}

  sanitizedGlossary(response: { data: any[] }): any[] {
    const sanitizedGlossary = response.data.map((g) => {
      const term = g.term ?? '(saknar term)';
      return {
        ...g,
        term: term.charAt(0).toUpperCase() + term.slice(1),
      };
    });
    return (this.glossary = sanitizedGlossary);
  }

  ngOnInit(): void {
    this.route.queryParamMap.subscribe((params) => {
      const course = params.get('course');
      const url = course
        ? `${this.baseUrl}?course=${encodeURIComponent(course)}`
        : this.baseUrl;

      this.loading = true;
      this.http.get<{ data: any[] }>(url).subscribe({
        next: (response) => {
          const sanitizedGlossary = this.sanitizedGlossary(response);
          this.glossary = sanitizedGlossary;
          this.loading = false;
        },
        error: (err) => {
          this.error = err.message ?? 'Något gick fel';
          this.loading = false;
        },
      });
    });
  }
}
