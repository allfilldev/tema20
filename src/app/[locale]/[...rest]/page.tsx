import { notFound } from 'next/navigation'

// Path asing di bawah locale tetap memakai layout dan halaman 404 bermerek.
export const dynamicParams = true

export default function CatchAll() {
  notFound()
}
