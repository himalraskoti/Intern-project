import Container from './Container'

export default function Footer() {
  return (
    <footer className="border-t bg-white">
      <Container>
        <div className="py-10 text-center text-sm text-slate-500">
          <p>© {new Date().getFullYear()} ShopEase. All rights reserved.</p>
        </div>
      </Container>
    </footer>
  )
}

