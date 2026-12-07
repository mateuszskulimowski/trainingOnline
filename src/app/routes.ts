import { Routes } from '@angular/router';
import { FaqPage } from './pages/faq/faq.page';
// import { CreatePlanUsersPage } from './pages/create-plan-users/create-plan-users.page';
// import {
//   AngularFireAuthGuard,
//   redirectUnauthorizedTo,
// } from '@angular/fire/compat/auth-guard';
// import { IsAdminGuard } from './guards/is-admin.guard';
// import { RegisterPage } from './pages/register/register.page';
// import { LoginPage } from './pages/login/login.page';
// import { UserListPage } from './pages/user-list/user-list.page';
// import { UserDetailsPage } from './pages/user-details/user-details.page';
// import { TrainingPlansPage } from './pages/user-plans/training-plans.page';
// import { EditPlanPage } from './pages/edit-plan/edit-plan.page';
// import { TrainingDetailsPage } from './pages/training-details/training-details.page';
// import { HomePage } from './pages/home/home.page';
// import { ReportsPage } from './pages/reports/reports.page';
// import { ReportsForUserPage } from './pages/reports-for-user/reports-for-user.page';
// const redirectUnauthorizedToLogin = () => redirectUnauthorizedTo(['login']);

export const routes: Routes = [
  { path: 'FAQ', component: FaqPage },
  //   {
  //     path: 'create-plan',
  //     component: CreatePlanUsersPage,
  //     // canActivate: [AngularFireAuthGuard, IsAdminGuard],
  //     data: { authGuardPipe: redirectUnauthorizedToLogin },
  //   },
  //   { path: 'register', component: RegisterPage },
  //   { path: 'login', component: LoginPage },
  //   {
  //     path: 'users-list',
  //     component: UserListPage,
  //     // canActivate: [AngularFireAuthGuard, IsAdminGuard],
  //     data: { authGuardPipe: redirectUnauthorizedToLogin },
  //   },
  //   {
  //     path: 'user/:userId',
  //     component: UserDetailsPage,
  //     // canActivate: [AngularFireAuthGuard, IsAdminGuard],
  //     data: { authGuardPipe: redirectUnauthorizedToLogin },
  //   },
  //   {
  //     path: 'create-plan/:authId',
  //     component: CreatePlanUsersPage,
  //     // canActivate: [AngularFireAuthGuard, IsAdminGuard],
  //     data: { authGuardPipe: redirectUnauthorizedToLogin },
  //   },
  //   {
  //     path: 'training-plans',
  //     component: TrainingPlansPage,
  //     // canActivate: [AngularFireAuthGuard],
  //     data: { authGuardPipe: redirectUnauthorizedToLogin },
  //   },
  //   {
  //     path: 'training-plans/:authId',
  //     component: TrainingPlansPage,
  //     // canActivate: [AngularFireAuthGuard, IsAdminGuard],
  //     data: { authGuardPipe: redirectUnauthorizedToLogin },
  //   },
  //   {
  //     path: 'edit-plan/:authId/:trainingId',
  //     component: EditPlanPage,
  //     // canActivate: [AngularFireAuthGuard, IsAdminGuard],
  //     data: { authGuardPipe: redirectUnauthorizedToLogin },
  //   },
  //   {
  //     path: 'training/:trainingId',
  //     component: TrainingDetailsPage,
  //     // canActivate: [AngularFireAuthGuard],
  //     data: { authGuardPipe: redirectUnauthorizedToLogin },
  //   },
  //   { path: '', component: HomePage },
  //   {
  //     path: 'home',
  //     component: HomePage,
  //     // canActivate: [AngularFireAuthGuard],
  //     data: { authGuardPipe: redirectUnauthorizedToLogin },
  //   },
  //   {
  //     path: 'reports/:authId',
  //     component: ReportsPage,
  //     // canActivate: [AngularFireAuthGuard, IsAdminGuard],
  //     data: { authGuardPipe: redirectUnauthorizedToLogin },
  //   },
  //   {
  //     path: 'reports',
  //     component: ReportsForUserPage,
  //     // canActivate: [AngularFireAuthGuard],
  //     data: { authGuardPipe: redirectUnauthorizedToLogin },
  //   },
];
