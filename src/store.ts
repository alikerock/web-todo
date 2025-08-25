import type { Todo, TodoCreate,TodoUpdate } from "./types";

//새 할일 추가 함수
export function add(todos:Todo[], input:TodoCreate):Todo[]{
  // const id = todos.length ? todos[todos.length - 1].id + 1 : 1;
  const id:number = todos.length ? Math.max(...todos.map(t=>t.id)) + 1 : 1;
  const now = new Date().toISOString();//"2025-08-22 12:16:00"
  const newTodo:Todo = {id, title:input.title.trim(), done:false, due:input.due, createdAt:now}
  return [...todos, newTodo];
}
//할일 체크 전환 함수
export function toggle(todos:Todo[], id:number){
  return todos.map(t=> t.id === id ? {...t, done:!t.done, updatedAt:new Date().toISOString()} :t); //수정할일 포함 모든 배열 반환
}
//수정 함수
export function update(todos:Todo[], id:number, patch:TodoUpdate){
  return todos.map(t=> t.id === id ? {...t, ...patch, updatedAt:new Date().toISOString()} :t); //수정할일 포함 모든 배열 반환
  //수정할일 포함 모든 배열 반환
}
//삭제 함수
export function remove(todos:Todo[], id:number):Todo[]{
  return todos.filter(t=>t.id !== id);
}