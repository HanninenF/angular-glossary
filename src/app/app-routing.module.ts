import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { GlossaryComponent } from './glossary/glossary.component';

const routes: Routes = [
  { path: 'glossary', component: GlossaryComponent }, // ✅ route för /glossary
  { path: '', redirectTo: 'glossary', pathMatch: 'full' }, // ✅ starta på /glossary
  { path: '**', redirectTo: 'glossary' }, // ✅ fånga övrigt
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
