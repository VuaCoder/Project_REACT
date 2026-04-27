import React from "react";
//khai báo mảng
// const array = [1,2,3]; -> có thể thêm phần tử, sửa giá trị, chỉ không thể "gán" 1 mảng/object khác
//khai báo object
// const object = {ten_thuoc_tinh: gia_tri};
//khai báo mảng các đối tượng (Array Of Objects)
const users = [{ id: 1, name: "MrBeast", job: "Youtuber", age: 24 }, { id: 2, name: "IShowSpeed", job: "Streamer", age: 21 }]

const showCeleb = () => {
    return users.map(({ id, name, age, job }) => (
        <React.Fragment key={id}>
            <p>Name: {name}</p>
            <p>Job: {job}</p>
        </React.Fragment>
    ))
}

export default showCeleb;
