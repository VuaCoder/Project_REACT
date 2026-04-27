import { useEffect } from "react";

const checkProject = studentName => {
    return new Promise((res, rej) => {
        console.log(`Đang kiểm tra đồ án của ${studentName}...`);
        setTimeout(() => {
            if (studentName === "Hoang Phuc") res({ name: "Hoàng Phúc", project: "React App", status: "Submitting" });
            else rej("Không tìm thấy đồ án của sinh viên này!");
        }, 1500)
    })
}

const gradeProject = ({ name, project }) => {
    return new Promise((res) => {
        console.log(`Đang chấm điểm cho đồ án: ${project}...`);
        setTimeout(() => {
            res(`Chúc mừng ${name}, đồ án ${project} của bạn đạt điểm A!`)
        }, 1000)
    })
}

const handleReview = async (name) => {
    try {
        const nameP = await checkProject(name);
        const projectP = await gradeProject(nameP);
        console.log(projectP);
    }
    catch (err) {
        console.log(err);
    }
}

const EffectComponent = () => {
    useEffect(() => { handleReview("Hoang Phuc") }, []);
    return null;
}

export default EffectComponent;

