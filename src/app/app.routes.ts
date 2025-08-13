import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { ApiDataComponent } from './pages/api-data/api-data.component';
import { FeedbackComponent } from './pages/feedback/feedback.component';

export const routes: Routes = [
  { path: '', component: HomeComponent, title: 'Home' },
  { path: 'api-data', component: ApiDataComponent, title: 'API Data' },
  { path: 'feedback', component: FeedbackComponent, title: 'Feedback Form' },
  { path: '**', redirectTo: '' }
];
