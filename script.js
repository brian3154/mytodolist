const input1 = document.getElementById('input1');
const btn1 = document.getElementById('btn1');
const content1 = document.getElementById('content1');
const btn2 = document.getElementById('btn2');
const toggleBtn = document.getElementById('toggle');

function createList() {
    const todoItem = document.createElement('div');
    todoItem.classList.add('todo-item');

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.classList.add('round-checkbox');

    const text = document.createElement('p');
    text.textContent = input1.value;
    text.classList.add('todo-text');

    const delBtn = document.createElement('button');
    delBtn.textContent = '삭제';
    delBtn.style.backgroundColor = '#ef4444';
    delBtn.style.color = 'white';

    todoItem.appendChild(checkbox);
    todoItem.appendChild(text);
    todoItem.appendChild(delBtn);
    content1.appendChild(todoItem);

    input1.value = "";

    // 삭제 버튼
    delBtn.addEventListener('click', () => todoItem.remove());

    // 체크 시 효과
    checkbox.addEventListener('change', () => {
        if (checkbox.checked) {
            text.style.textDecoration = 'line-through';
            text.style.color = '#6b7280';
        } else {
            text.style.textDecoration = 'none';
            text.style.color = 'white';
        }
    });

    // 초기화 버튼
    btn2.addEventListener('click', () => {
        content1.innerHTML = '';
    });
}

btn1.addEventListener('click', () => {
    if (input1.value.trim() === "") {
        alert("제목 입력해");
    } else {
        createList();
    }
});
toggleBtn.addEventListener('click', function(){
    if (toggleBtn.checked) {
        document.body.classList.add('dark-mode');
    } else {
        document.body.classList.remove('dark-mode');
    }
})
input1.addEventListener('keydown', function(event) {
    if (event.key === 'Enter') {
        createList();
    }
});