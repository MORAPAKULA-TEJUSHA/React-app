
/**
 * i want to create nested html using react
 * <div id="parent">
 *    <div id="child">
 *       <h1>This is h1 tag</h1>
 *      <h2>This is h2 tag</h2> // here h1 and h2 are siblings so, we need to wrap them in an array
 *   </div>
 * <div id ="child 2">
 *      <h1>This is h1 tag</h1>
 *      <h2>This is h2 tag</h2>
 * </div>
 * how to create the above structure using react
 */

// just a example of react element creation using React.createElement method
/**
 * React.createElement(type, props, children)
 * type : element type -- h1, div ,p
 * props : attributes -- id, class
 * children

// const parent = React.createElement("div", {id : "parent"},
//                     React.createElement("div", {id : "child"},
//                         [React.createElement("h1", {}, "hello World from React"),
//                          React.createElement("h2", {}, "Namste React from h2 tag")]
//                     ),
//                     React.createElement("div", {id : "child 2"},
//                         [React.createElement("h1", {}, "hello World from React"),
//                          React.createElement("h2", {}, "Namste React from h2 tag")]
//                     )
//                 );

//  console.log(parent); // it is object -- react element is a js object

//const heading = React.createElement("h1", {id : "heading"}, "Hello World from React"); // create element has 3 agruments - element type, props, children
// const root = ReactDOM.createRoot(document.getElementById("root"));
// root.render(parent);
*/

// react - React.createElement() --> object --> HTML element (rendered on the DOM)

import React from "react";
import ReactDOM from "react-dom/client";

//const heading = React.createElement("h1", {id : "heading"}, "Hello World from React"); // create element has 3 agruments - element type, props, children

// jsx -> - React.createElement() --> react js object --> HTML element (rendered on the DOM)

const jsxHeading =  <h1 id="heading">Hello World from React using JSX</h1>;

//functional component

// i want to write one more component which returns jsx element like title component

const Title = () => (
  <h1 className="head">This is title from functional component</h1>
); // functional component which returns jsx element

//so , i want to call this Title component inside another component called HeadingComponent

const HeadingComponent = () => (
  <div id ="container">
    <Title/> {/* calling Title component inside HeadingComponent */}
    <h1  className="heading">This is heading from functional component</h1>
  </div>
); // functional component which returns jsx element

console.log(HeadingComponent)
console.log(Title)

const root = ReactDOM.createRoot(document.getElementById("root"));
// root.render(jsxHeading); -- rendering jsx element
root.render(<HeadingComponent />); // rendering functional component
