import { useEffect } from "react";

const inputCard = (pin) => {
    return new Promise((res, rej) => {
        console.log("Checking card...");
        setTimeout(() => {
            if (pin === "1234") {
                res("OK!") // đóng gói lại
            } else rej("Input again!");
        }, 1000)
    })
}

const withdrawMoney = (muonRut) => {
    return new Promise((res, rej) => {
        console.log("Checking money...");
        setTimeout(() => {
            const soDu = 5000;
            if (muonRut <= soDu) res("NGON!");
            else rej("No sufficient!");
        }, 1000)
    })
}
// thuan promise
// const runTest1 = (pin, money) => {
//     inputCard(pin).then((msg) => {
//         return withdrawMoney(money);
//         console.log(msg);
//     })
//         .then((result) => {
//             console.log(result);
//         })
//         .catch((err) => {
//             console.log(err);
//         })
//         .finally(() => {
//             console.log("DONE");
//         })
// }
// su dung async/await
const runTest2 = async (pin, money) => {
    try {
        const cardStatus = await inputCard(pin);
        console.log(cardStatus); // trả về đây
        const withdraw = await withdrawMoney(money);
        console.log(withdraw);
    }
    catch (err) {
        console.log(err);
    }
}
// runTest1("1234", 6000);
const MyComponent = () => {
    useEffect(() => {
        runTest2("1234", 3000);
    }, []);
    return null;
}
export default MyComponent;
