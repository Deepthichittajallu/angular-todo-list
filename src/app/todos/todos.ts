import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-todos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './todos.html',
  styleUrls: ['./todos.css']
})
export class TodosComponent {

  task: string = "";

  todos: { text: string; done: boolean }[] = [];

  constructor(){
    this.loadTasks();
  }

  addTask(){
    if(this.task.trim()){
      this.todos.push({text:this.task, done:false});
      this.task="";
      this.saveTasks();
    }
  }

  toggleTask(index:number){
    this.todos[index].done = !this.todos[index].done;
    this.saveTasks();
  }

  deleteTask(index:number){
    this.todos.splice(index,1);
    this.saveTasks();
  }

  completedCount(){
    return this.todos.filter(t => t.done).length;
  }

  clearCompleted(){
    this.todos = this.todos.filter(t => !t.done);
    this.saveTasks();
  }

  saveTasks(){
    if (typeof window !== 'undefined') {
      localStorage.setItem("todos", JSON.stringify(this.todos));
    }
  }

  loadTasks(){
    if (typeof window !== 'undefined') {
      const data = localStorage.getItem("todos");
      if(data){
        this.todos = JSON.parse(data);
      }
    }
  }

}