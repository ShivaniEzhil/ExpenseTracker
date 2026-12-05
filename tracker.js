const amountInput = document.getElementById('expenseAmount');
const descriptionInput = document.getElementById('description');
const categoryInput = document.getElementById('category');

let editExpense = null;

const addButton = document.getElementById('addExpense');
addButton.addEventListener('click', (event) => {
    event.preventDefault();
    const ul = document.getElementById('expenseList');

    const cost = Number(amountInput.value);
    const description = descriptionInput.value;
    const category = categoryInput.value;

    if(editExpense) {
        editExpense.firstChild.textContent = `₹ ${cost} - ${description} - ${category}`;
        editExpense = null;
    }
    else{
        const li = document.createElement('li');
        li.textContent = `₹ ${cost} - ${description} - ${category}`;

        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Delete';
        deleteBtn.className = 'delete-btn';
        deleteBtn.addEventListener('click', () => {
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