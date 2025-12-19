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


const parent = React.createElement("div", {id : "parent"},
                    React.createElement("div", {id : "child"},
                        [React.createElement("h1", {}, "hello World from React"),
                         React.createElement("h2", {}, "Namste React from h2 tag")]
                    ),
                    React.createElement("div", {id : "child 2"},
                        [React.createElement("h1", {}, "hello World from React"),
                         React.createElement("h2", {}, "Namste React from h2 tag")]
                    )
                );

 console.log(parent); // it is object -- react elementis a js object

//const ing = React.createElement("h1", {id : "heading"}, "Hello World from React"); // create element has 3 agruments - element type, props, children
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(parent);