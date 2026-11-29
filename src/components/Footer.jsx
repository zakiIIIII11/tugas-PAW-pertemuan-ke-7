function Footer({ student }) {
  return (
    <footer className="footer">
      <p>
        &copy; {new Date().getFullYear()} EduTask React — Dibuat oleh{" "}
        <strong>{student.name}</strong> ({student.nim})
      </p>
    </footer>
  );
}

export default Footer;
