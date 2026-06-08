export default {
  data() {
    return {
      newTask: '',
      tasks: [
        { id: 1, text: 'Изучить директивы v-bind, v-model', done: false },
        { id: 2, text: 'Попрактиковать v-for и v-if', done: false },
        { id: 3, text: 'Выгрузить проект на GitHub', done: true }
      ],
      filter: 'all' // all, active, completed
    }
  },
  computed: {
    filteredTasks() {
      if (this.filter === 'active') {
        return this.tasks.filter(t => !t.done)
      }
      if (this.filter === 'completed') {
        return this.tasks.filter(t => t.done)
      }
      return this.tasks
    },
    remainingCount() {
      return this.tasks.filter(t => !t.done).length
    }
  },
  methods: {
    addTask() {
      if (this.newTask.trim() === '') return
      const newId = Date.now()
      this.tasks.push({
        id: newId,
        text: this.newTask,
        done: false
      })
      this.newTask = ''
    },
    toggleTask(task) {
      task.done = !task.done
    },
    deleteTask(id) {
      this.tasks = this.tasks.filter(t => t.id !== id)
    },
    clearCompleted() {
      this.tasks = this.tasks.filter(t => !t.done)
    }
  },
  template: `
    <div class="todo-container">
      <h1>📝 Мой список дел</h1>
      
      <!-- Форма добавления -->
      <div class="add-task">
        <input 
          type="text" 
          v-model="newTask" 
          @keyup.enter="addTask"
          placeholder="Что нужно сделать?"
        >
        <button @click="addTask">➕ Добавить</button>
      </div>

      <!-- Фильтры -->
      <div class="filters">
        <button @click="filter = 'all'" :class="{ active: filter === 'all' }">Все</button>
        <button @click="filter = 'active'" :class="{ active: filter === 'active' }">Активные</button>
        <button @click="filter = 'completed'" :class="{ active: filter === 'completed' }">Выполненные</button>
      </div>

      <!-- Список задач -->
      <ul class="task-list">
        <li 
          v-for="task in filteredTasks" 
          :key="task.id"
          :class="{ completed: task.done }"
        >
          <input type="checkbox" v-model="task.done">
          <span>{{ task.text }}</span>
          <button @click="deleteTask(task.id)" class="delete-btn">🗑️</button>
        </li>
        <li v-if="filteredTasks.length === 0" class="empty-message">
          Нет задач в этом разделе 🎉
        </li>
      </ul>

      <!-- Статистика и действия -->
      <div class="stats">
        <span>Осталось: {{ remainingCount }}</span>
        <button v-if="tasks.some(t => t.done)" @click="clearCompleted" class="clear-btn">
          Очистить выполненные
        </button>
      </div>
    </div>
  `
}