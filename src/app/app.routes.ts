import { Routes } from '@angular/router';
import { HomePageComponent } from './pages/home-page/home-page.component';
import { CounterPageComponent } from './pages/counter-page/counter-page.component';
import { StructuralDirectivesPageComponent } from './pages/structural-directives-page/structural-directives-page.component';
import { AttributeDirectivesPageComponent } from './pages/ attribute-directives-page/ attribute-directives-page.component';
import { DataBindingPageComponent } from './pages/data-binding-page/data-binding-page.component';
import { ServicePageComponent as SevicePageComponent } from './pages/service-page/service-page.component';
import { PagesPipesComponent } from './pages/pages-pipes/pages-pipes.component';

export const routes: Routes = [
    { path: 'home', component: HomePageComponent, },
    { path: 'counter',component: CounterPageComponent, },
    { path: 'structural-directives', component: StructuralDirectivesPageComponent },
    { path:'attribute-directives', component: AttributeDirectivesPageComponent},
    { path:'data-binding', component: DataBindingPageComponent},
    { path: 'service-page', component: SevicePageComponent},
    {path: 'pipes', component: PagesPipesComponent},
    { path: '**', redirectTo: 'home', pathMatch: 'full' }
   
];

