const people = [
    { name: 'Jack', age: 50 },
    { name: 'Michael', age: 9 },
    { name: 'John', age: 40 },
    { name: 'Ann', age: 19 },
    { name: 'Elisabeth', age: 16 }
]
//Bài số 1
//Find the first person
const findFirstPerson = () => console.log(people.find(({ age }) => (age >= 10 && age <= 20))) //find sử dụng để trả về 1 object đầu tiên phù hợp với điều kiện
findFirstPerson();
//Find all person
const findAllPerson = () => console.log(people.filter(({ age }) => (age >= 10 && age <= 20))) //filter sử dụng để trả về mảng phù hợp với điều kiện
findAllPerson();
//Check if every person is teenager
const checkEveryPerson = () => console.log(people.every(({ age }) => (age >= 10 && age <= 20))) //every sử dụng để trả về 1 boolean true or false (kiểm tra mọi phần tử phù hợp với điều kiện)
checkEveryPerson();
//Check if any person is teenager
const checkAnyPerson = () => console.log(people.some(({ age }) => (age >= 10 && age <= 20))) //some sử dụng để trả về 1 boolean true or false (kiểm tra nếu có phần tử phù hợp với điều kiện)
checkAnyPerson();

//Bài số 2
const array = [1, 2, 3, 4]

const sumFunction = () => {
    console.log(array.reduce((accumulation, total) => (accumulation + total), 0))
}
sumFunction();
const productFunction = () => {
    console.log(array.reduce((accumulation, total) => (accumulation * total), 1))
}
productFunction();
//Bài số 3
const companies = [
    { name: "Company One", category: "Finance", start: 1981, end: 2004 },
    { name: "Company Two", category: "Retail", start: 1992, end: 2008 },
    { name: "Company Three", category: "Auto", start: 1999, end: 2007 },
    { name: "Company Four", category: "Retail", start: 1989, end: 2010 },
    { name: "Company Five", category: "Technology", start: 2009, end: 2014 },
    { name: "Company Six", category: "Finance", start: 1987, end: 2010 },
    { name: "Company Seven", category: "Auto", start: 1986, end: 1996 },
    { name: "Company Eight", category: "Technology", start: 2011, end: 2016 },
    { name: "Company Nine", category: "Retail", start: 1981, end: 1989 }
];

const ages = [33, 12, 20, 16, 5, 54, 21, 44, 61, 13, 15, 45, 25, 64, 32];

const person = {
    name: "Costas",
    address: {
        street: "Lalaland 12"
    }
};

//Print the Company name
const inName = () => companies.forEach(({ name }) => console.log(name));
// inName();
//Print the name of each company that started after 1987
const companyAfter1987 = () => console.log(companies.filter(({ start }) => start > 1987));
companyAfter1987();
//Get only the companies that have category Retail,
//increment their start by 1 and append in the DOM a div that has the name, the category, the start and the end in paragraphs elements
const companiesRetail = () => {
    companies.filter(({ category }) => category === "Retail")
        //...companies là rest, dùng để lấy tất cả phần tử, ...companies sau là spread, dùng để trả ngược lại tất cả thuộc tính
        .map(({ start, ...companies }) => ({ ...companies, start: start + 1 }))
        //or .map(companies => ({ ...companies, start: companies.start + 1 }))
        .forEach(({ name, category, start, end }) => console.log(name, category, start, end));
}
companiesRetail();