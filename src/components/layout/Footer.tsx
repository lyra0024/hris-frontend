export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="hris-footer">
      &copy; {year} HRIS. All rights reserved.
    </footer>
  )
}
