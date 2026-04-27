
// spread operator
//1. Copy mảng
const original = [1, 2, 3];
const copy = [...original];

copy.push(4);
console.log(original); // [1, 2, 3] (Vẫn nguyên vẹn)
console.log(copy);     // [1, 2, 3, 4]
//2. Gộp mảng
const part1 = ['Apple', 'Banana'];
const part2 = ['Mango', 'Orange'];

const allFruits = [...part1, ...part2, 'Kiwi'];
console.log(allFruits)
//Kết quả: ['Apple', 'Banana', 'Mango', 'Orange', 'Kiwi']
//3. Đối với đối tượng
const user = { name: 'An', age: 20 };

// Tạo user mới dựa trên user cũ nhưng đổi tên và thêm nghề nghiệp
const updatedUser = {
    ...user, //lấy tất cả thuộc tính của user trước đó
    name: 'Bình',
    job: 'Dev'
};
console.log(updatedUser); // { name: 'Bình', age: 20, job: 'Dev' }
// 4. Truyền tham số cho hàm
const prices = [10, 50, 5];
const maxPrice = Math.max(...prices);
// Nó tương đương với: Math.max(10, 50, 5)
console.log(maxPrice); // 50
// 5. Phân biệt Rest parameter
const [first, ...others] = [1, 2, 3, 4];
console.log(first);  // 1
console.log(others); // [2, 3, 4] (Gom các phần tử còn lại vào một mảng)
const array = [1, 2, 3];
//<a tabindex="0" class="btn btn-secondary" data-toggle="popover" data-trigger="focus" title="Popup title" data-content="Popup content">Trigger</a>
const arrFunction = () => array.forEach(x => console.log(x))
export default arrFunction;

