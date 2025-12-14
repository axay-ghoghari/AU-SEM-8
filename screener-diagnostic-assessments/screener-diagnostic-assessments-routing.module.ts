import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ErrorComponent } from '../shared/components/error/error.component';
import { AppBaseRoutes } from './../shared/constants/common';
import { ScreenerDiagnosticRoutes } from './constants/screener-diagnostic-assessments.constants';
import { ScreenerDiagnosticAssessmentsComponent } from './screener-diagnostic-assessments.component';

const childRoutes: Routes = [
    {
        path: ScreenerDiagnosticRoutes.ASSESSMENTS_SUMMARY,
        loadChildren: () =>
            import('./assessments-summary/assessments-summary.module').then((m) => m.AssessmentsSummaryModule),
    },
    {
        path: AppBaseRoutes.ERROR,
        component: ErrorComponent,
    },
    { path: '**', redirectTo: AppBaseRoutes.ERROR },
];

const routes: Routes = [
    {
        path: '',
        component: ScreenerDiagnosticAssessmentsComponent,
        children: childRoutes,
    },
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule],
})
export class ScreenerDiagnosticAssessmentsRoutingModule {}
