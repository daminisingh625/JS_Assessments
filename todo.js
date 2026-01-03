// Select DOM elements
const list = document.querySelector('ul')
const addBtn = document.getElementById('addBtn')
const clrBtn = document.getElementById('clearBtn')
const input = document.getElementById('taskInput')

for (let i = 0; i < localStorage.length; i++) {
  const key = localStorage.key(i)
  const value = localStorage.getItem(key)

  const li = document.createElement('li')
  li.textContent = value
  list.appendChild(li)
}

let count = localStorage.length + 1

addBtn.addEventListener('click', () => {
  const task = input.value.trim()
  if (task) {
    localStorage.setItem(count, task)

    const li = document.createElement('li')
    li.textContent = task
    list.appendChild(li)

    count++
    input.value = ''
  }
})

clrBtn.addEventListener('click', () => {
  localStorage.clear()
  //console.log('fired')
  list.innerHTML = ''
})