
// if i wite header.js this will also work, but as this is acomponent , not a normal js file, so its a good practice to write .jsx
import React from "react";
const Header = (props) => {
    return <h1>{props.heading}</h1>
};
export default Header;