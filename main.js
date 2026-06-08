import { createApp } from 'https://unpkg.com/vue@3/dist/vue.esm-browser.js'
import TodoApp from './components/TodoApp.js'

const app = createApp({})
app.component('todo-app', TodoApp)
app.mount('#app')