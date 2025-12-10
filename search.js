const students = [
    {id : 1, name : "Jolivet", age: 24},
    {id : 2, name : "Aline", age: 21},
    {id : 3, name : "Kevin", age: 28},
    {id : 4, name : "Sarah", age: 19},
]


export function searchById(id){
    return students.find(students => students.id === id) || "Student not found";
}

export function searchByName(name){
    if (typeof name !== 'string') return "No student with that name";
    const found = students.find(s => s.name.trim().toLowerCase() === s.name.toLowerCase() && typeof s.name === 'string');
    return found || "No student with that name";

}

export function filterByAge(minAge){
    if (typeof minAge !== 'number') return "No student with that age";
    const filtered = students.filter(s => s.age >= minAge);
    return filtered.length > 0 ? filtered : "No student with that age";
    
}
