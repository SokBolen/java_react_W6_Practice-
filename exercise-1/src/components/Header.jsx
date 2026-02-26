import pnLogo from "../assets/pn-logo.png";
// import React from "react";

export default function Header({ batchName }) {
    return(
        <header id="header">
            <img src={pnLogo} alt="PN Logo" />
            <h1>Students results for {batchName}</h1>
                </header>
        );
    };
