  let startTime;
    let elapsedTime = 0;
    let timerInterval;

    // Load previous session data
    if (sessionStorage.getItem('startTime')) {
      startTime = Number(sessionStorage.getItem('startTime'));
      elapsedTime = Number(sessionStorage.getItem('elapsedTime'));
      if (sessionStorage.getItem('isRunning') === 'true') {
        startTimer();
      } else {
        updateDisplay(elapsedTime);
      }
    }

    function timeToString(time) {
      let diffInHrs = Math.floor(time / 3600000);
      let diffInMin = Math.floor((time % 3600000) / 60000);
      let diffInSec = Math.floor((time % 60000) / 1000);

      let formattedHrs = diffInHrs.toString().padStart(2, "0");
      let formattedMin = diffInMin.toString().padStart(2, "0");
      let formattedSec = diffInSec.toString().padStart(2, "0");

      return `${formattedHrs}:${formattedMin}:${formattedSec}`;
    }

    function updateDisplay(time) {
      document.getElementById("timer").textContent = timeToString(time);
    }

    function startTimer() {
      if (!timerInterval) {
        startTime = Date.now() - elapsedTime;
        timerInterval = setInterval(function() {
          elapsedTime = Date.now() - startTime;
          updateDisplay(elapsedTime);

          // Save current state
          sessionStorage.setItem('startTime', startTime);
          sessionStorage.setItem('elapsedTime', elapsedTime);
          sessionStorage.setItem('isRunning', 'true');
        }, 1000);
      }
    }

    function stopTimer() {
      clearInterval(timerInterval);
      timerInterval = null;
      sessionStorage.setItem('elapsedTime', elapsedTime);
      sessionStorage.setItem('isRunning', 'false');
    }

    function resetTimer() {
      clearInterval(timerInterval);
      timerInterval = null;
      elapsedTime = 0;
      updateDisplay(elapsedTime);
      sessionStorage.clear();
    }

    document.getElementById("start").addEventListener("click", startTimer);
    document.getElementById("stop").addEventListener("click", stopTimer);
    document.getElementById("reset").addEventListener("click", resetTimer);
     const addNoteBtn = document.getElementById('addNoteBtn');
    const noteText = document.getElementById('noteText');
    const notesContainer = document.getElementById('notesContainer');

    // Load saved notes from LocalStorage
    let notes = JSON.parse(localStorage.getItem('notes')) || [];
    renderNotes();

    // Add new note
    addNoteBtn.addEventListener('click', () => {
      const text = noteText.value.trim();
      if (text === "") {
        alert("Please write something before adding a note!");
        return;
      }
      notes.push(text);
      noteText.value = "";
      saveNotes();
      renderNotes();
    });

    // Delete a note
    function deleteNote(index) {
      notes.splice(index, 1);
      saveNotes();
      renderNotes();
    }

    // Save notes to LocalStorage
    function saveNotes() {
      localStorage.setItem('notes', JSON.stringify(notes));
    }

    // Display all notes
    function renderNotes() {
      notesContainer.innerHTML = "";
      notes.forEach((note, index) => {
        const noteDiv = document.createElement('div');
        noteDiv.classList.add('note');
        noteDiv.innerHTML = `
          <button class="delete-btn" onclick="deleteNote(${index})">&times;</button>
          <p>${note}</p>
        `;
        notesContainer.appendChild(noteDiv);
      });
    }

    // Make deleteNote accessible globally
    window.deleteNote = deleteNote;
     const taskInput = document.getElementById('taskInput');
    const addBtn = document.getElementById('addBtn');
    const taskList = document.getElementById('taskList');

    let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

    // Render tasks on load
    renderTasks();

    // Add new task
    addBtn.addEventListener('click', () => {
      const text = taskInput.value.trim();
      if (text === "") {
        alert("Please enter a task!");
        return;
      }
      const newTask = { text: text, completed: false };
      tasks.push(newTask);
      taskInput.value = "";
      saveTasks();
      renderTasks();
    });

    // Toggle complete
    function toggleComplete(index) {
      tasks[index].completed = !tasks[index].completed;
      saveTasks();
      renderTasks();
    }

    // Delete task
    function deleteTask(index) {
      tasks.splice(index, 1);
      saveTasks();
      renderTasks();
    }

    // Save to localStorage
    function saveTasks() {
      localStorage.setItem('tasks', JSON.stringify(tasks));
    }

    // Render all tasks
    function renderTasks() {
      taskList.innerHTML = "";
      tasks.forEach((task, index) => {
        const li = document.createElement('li');
        li.classList.toggle('completed', task.completed);
        li.innerHTML = `
          <span class="task-text">${task.text}</span>
          <div class="actions">
            <button class="complete-btn" onclick="toggleComplete(${index})">
              ${task.completed ? "Undo" : "Done"}
            </button>
            <button class="delete-btn" onclick="deleteTask(${index})">✕</button>
          </div>
        `;
        taskList.appendChild(li);
      });
    }

    // Make functions accessible globally
    window.toggleComplete = toggleComplete;
    window.deleteTask = deleteTask;
    const form = document.getElementById("surveyForm");
    const message = document.getElementById("message");

    // Load saved data from localStorage
    window.addEventListener("load", () => {
      const savedData = JSON.parse(localStorage.getItem("surveyData"));
      if (savedData) {
        document.getElementById("name").value = savedData.name || "";
        document.getElementById("age").value = savedData.age || "";
        document.getElementById("rating").value = savedData.rating || "";
        document.getElementById("comments").value = savedData.comments || "";
      }
    });

    // Save form data to localStorage
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const surveyData = {
        name: document.getElementById("name").value,
        age: document.getElementById("age").value,
        rating: document.getElementById("rating").value,
        comments: document.getElementById("comments").value
      };

      localStorage.setItem("surveyData", JSON.stringify(surveyData));
      message.textContent = "Your response has been saved!";
      setTimeout(() => (message.textContent = ""), 2000);
    });
    const products = [
      { id: 1, name: "Laptop", price: 55000 },
      { id: 2, name: "Headphones", price: 2500 },
      { id: 3, name: "Smartphone", price: 30000 },
      { id: 4, name: "Keyboard", price: 1200 },
      { id: 5, name: "Mouse", price: 800 },
      { id: 6, name: "Smartwatch", price: 6000 },
    ];

    let cart = JSON.parse(localStorage.getItem("cartData")) || [];

    const productList = document.getElementById("productList");
    const cartList = document.getElementById("cartList");
    const cartTotal = document.getElementById("cartTotal");
    const searchInput = document.getElementById("searchInput");
    const clearCartBtn = document.getElementById("clearCart");

    // Display Products
    function displayProducts(filter = "") {
      productList.innerHTML = "";
      const filteredProducts = products.filter(p =>
        p.name.toLowerCase().includes(filter.toLowerCase())
      );

      filteredProducts.forEach(product => {
        const div = document.createElement("div");
        div.className = "product";
        div.innerHTML = `
          <h4>${product.name}</h4>
          <p>Price: ₹${product.price}</p>
          <button onclick="addToCart(${product.id})">Add to Cart</button>
        `;
        productList.appendChild(div);
      });
    }

    // Add to Cart
    function addToCart(id) {
      const item = products.find(p => p.id === id);
      const existing = cart.find(p => p.id === id);

      if (existing) {
        existing.quantity++;
      } else {
        cart.push({ ...item, quantity: 1 });
      }

      saveCart();
      displayCart();
    }

    // Display Cart
    function displayCart() {
      cartList.innerHTML = "";
      let total = 0;

      cart.forEach(item => {
        total += item.price * item.quantity;

        const div = document.createElement("div");
        div.className = "cart-item";
        div.innerHTML = `
          <h4>${item.name}</h4>
          <p>Price: ₹${item.price}</p>
          <p>Qty: ${item.quantity}</p>
          <button onclick="removeFromCart(${item.id})">Remove</button>
        `;
        cartList.appendChild(div);
      });

      cartTotal.textContent = `Total: ₹${total}`;
    }

    // Remove from Cart
    function removeFromCart(id) {
      cart = cart.filter(item => item.id !== id);
      saveCart();
      displayCart();
    }

    // Clear Cart
    clearCartBtn.addEventListener("click", () => {
      cart = [];
      saveCart();
      displayCart();
    });

    // Save Cart to LocalStorage
    function saveCart() {
      localStorage.setItem("cartData", JSON.stringify(cart));
    }

    // Search Products
    searchInput.addEventListener("keyup", (e) => {
      displayProducts(e.target.value);
    });

    // Initial Load
    window.onload = () => {
      displayProducts();
      displayCart();
    };
     const expenseName = document.getElementById("expenseName");
    const expenseAmount = document.getElementById("expenseAmount");
    const addExpenseBtn = document.getElementById("addExpenseBtn");
    const expenseList = document.getElementById("expenseList");
    const totalAmount = document.getElementById("totalAmount");

    let expenses = JSON.parse(localStorage.getItem("expensesData")) || [];

    // Display all expenses
    function displayExpenses() {
      expenseList.innerHTML = "";
      let total = 0;

      expenses.forEach((item, index) => {
        total += item.amount;

        const li = document.createElement("li");
        li.innerHTML = `
          ${item.name} - ₹${item.amount}
          <button class="remove-btn" onclick="removeExpense(${index})">X</button>
        `;
        expenseList.appendChild(li);
      });

      totalAmount.textContent = `Total: ₹${total}`;
    }

    // Add expense
    addExpenseBtn.addEventListener("click", () => {
      const name = expenseName.value.trim();
      const amount = parseFloat(expenseAmount.value);

      if (name === "" || isNaN(amount) || amount <= 0) {
        alert("Please enter valid expense details!");
        return;
      }

      const newExpense = { name, amount };
      expenses.push(newExpense);

      saveExpenses();
      displayExpenses();

      expenseName.value = "";
      expenseAmount.value = "";
    });

    // Remove expense
    function removeExpense(index) {
      expenses.splice(index, 1);
      saveExpenses();
      displayExpenses();
    }

    // Save to localStorage
    function saveExpenses() {
      localStorage.setItem("expensesData", JSON.stringify(expenses));
    }

    // On page load
    window.onload = () => {
      displayExpenses();
    };