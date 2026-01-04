import { Routes } from '@angular/router';
import { ProjectComponent } from './project/project.component';
import { StudentsListComponent } from './students/students-list/students-list.component';
import { StudentsCreateComponent } from './students/students-create/students-create.component';
import { StudentsEditComponent } from './students/students-edit/students-edit.component';

export const routes: Routes = [
    {
        path: '',
        component: StudentsEditComponent
    },
    {
        path: 'projects',
        component: ProjectComponent
    },
    {
        path: 'students',
        component: StudentsListComponent
    },
    {
        path: 'students/create',
        component: StudentsCreateComponent
    }

];
