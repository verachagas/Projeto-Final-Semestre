import "./Footer.css";

function Footer(props) {
  return (
    <footer>
      <div className="container">
        <p>
          © {props.year} {props.companyName}
        </p>
      </div>
    </footer>
  );
}

export default Footer;