import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
// import App from './App';
import reportWebVitals from './reportWebVitals';
// import Learn from './slot2/learn';
// import UIStructure from './slot2/UIStructure/UI.jsx';
// import ClassComponent from './slot2/MyComponents.jsx'
// import MyComponent from './slot2/MyComponents.jsx';
// import FragmentComponent from './slot2/UIStructure/Fragment.jsx'
// import ObjectMapping from './slot2/UIStructure/ObjectMappingNFragment.jsx'
// import BarcaTeam from './slot2/bai_tap/ComponentFragmentNDestructuring.jsx';
import Bai3 from './slot3/bai3.jsx';
import RunTest from './slot3/PromiseExample.jsx';
import HandleReview from './slot3/baiTapPromise.jsx';
const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
  <React.StrictMode>  {/*config cấu hình lỗi */}
    <Bai3 />
    {/* <RunTest /> */}
    <HandleReview />
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
