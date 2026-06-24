import { Routes } from '@angular/router';
 import {ListagemTarefas} from './listagem-tarefas/listagem-tarefas';
import {CriarTarefa} from './criar-tarefa/criar-tarefa';
export const routes: Routes = [
    {path: "", component: ListagemTarefas},
    {path: "criar-tarefa", component: CriarTarefa}
]