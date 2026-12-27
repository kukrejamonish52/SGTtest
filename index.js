let search=document.querySelector("#search");
let studentTable=document.querySelector("#studentTable");
let sortButton=document.querySelector("#sort");
students=[
    {name:'Alice',score:85},
    {name:'Bob',score:92},
    {name:'Charlie',score:78},
    {name:'Dev',score:90},
    {name:'Rohan',score:88}
];
let tbody=document.createElement('tbody');
let head=document.createElement('th');
head.textContent='Name';
tbody.appendChild(head);
head=document.createElement('th');
head.textContent='Score';
tbody.appendChild(head);

for(let student of students){
    let row=document.createElement('tr');
    let nameCell=document.createElement('td');
    let scoreCell=document.createElement('td');

    nameCell.textContent=student.name;
    scoreCell.textContent=student.score;

    row.appendChild(nameCell);
    row.appendChild(scoreCell);
    tbody.appendChild(row);
    studentTable.appendChild(tbody);
}

// sortButton.addEventListener('click',()=>{
//     for(let student of students){
        
//     }
// })
function renderStudents(students){
    tbody.innerHTML='';
    students.forEach((student)=>{
        let row=document.createElement('tr');
        let nameCell=document.createElement('td');
        let scoreCell=document.createElement('td');

        nameCell.textContent=student.name;
        scoreCell.textContent=student.score;

        row.appendChild(nameCell);
        row.appendChild(scoreCell);
        tbody.appendChild(row);
    });
}
search.addEventListener('input',()=>{
    let searchText=search.value.toLowerCase();
    let filteredStudents=students.filter(student=>student.name.toLowerCase().includes(searchText));
    renderStudents(filteredStudents);
})
