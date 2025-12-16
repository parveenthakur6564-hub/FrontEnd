import React from "react";

const Footer = () => {
  return (
    <footer style={{
      backgroundColor: "#000",
      color: "#fff",
      textAlign: "center",
      padding: "15px 0",
      marginTop: "20px"
    }}>
      <p>© {new Date().getFullYear()} Uber. All rights reserved.</p>
    </footer>
  );
};

export default Footer;
