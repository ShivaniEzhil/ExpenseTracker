const amountInput = document.getElementById('expenseAmount');
const descriptionInput = document.getElementById('description');
const categoryInput = document.getElementById('category');

let editExpense = null;

let expenses = JSON.parse(localStorage.getItem('expense')) || [];
let editIndex = null;

const addButton = document.getElementById('addExpense');
addButton.addEventListener('click', (event) => {
    event.preventDefault();
    const ul = document.getElementById('expenseList');

    const cost = Number(amountInput.value);
    const description = descriptionInput.value;
    const category = categoryInput.value;

    if(editExpense) {
        expenses[editIndex] = { cost, description, category };
        localStorage.setItem('expense', JSON.stringify(expenses));
        editExpense.firstChild.textContent = `₹ ${cost} - ${description} - ${category}`;
        editExpense = null;
        editIndex = null;
    }
    else{
        const li = document.createElement('li');
        li.textContent = `₹ ${cost} - ${description} - ${category}`;
        expenses.push({ cost, description, category });
        localStorage.setItem('expense', JSON.stringify(expenses));

        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Delete';
        deleteBtn.className = 'delete-btn';
        deleteBtn.addEventListener('click', () => {
            expenses.splice(index, 1);
            localStorage.setItem('expense', JSON.stringify(expenses));
            ul.removeChild(li);
        });
        li.appendChild(deleteBtn);

        const EditBtn = document.createElement('button');
        EditBtn.textContent = 'Edit';
        EditBtn.className = 'edit-btn';
        EditBtn.addEventListener('click', () => {
            editExpense = li;

            amountInput.value = cost;
            descriptionInput.value = description;
            categoryInput.value = category;
        });
        li.appendChild(EditBtn);

        ul.appendChild(li);

    }

    amountInput.value = '';
    descriptionInput.value = '';
    categoryInput.value = '';

})