// cách cũ (tham khảo/dự án cũ)
import React from "react";

//cách mới (function)
const MyComponent = ({ name, price }) => {
    return (
        <section>
            <h1>Product name: {name}</h1> {/* dynamic text */}

            <h2>Price: {price}</h2>
        </section>
    );
}

export default MyComponent;
