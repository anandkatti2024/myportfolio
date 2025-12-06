import "../app/styles/footer.css"

export default function Footer() {
  return (
    <footer className="footer">
      <p>© {new Date().getFullYear()} Anand — Full Stack Developer.</p>
    </footer>
  );
}
