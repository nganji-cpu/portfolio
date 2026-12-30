import { ArrowRight } from 'lucide-react'
import Container from '../components/ui/Container'
import SectionLabel from '../components/ui/SectionLabel'
import ButtonLink from '../components/ui/ButtonLink'
import Seo from '../components/seo/Seo'

export default function NotFound() {
  return (
    <>
      <Seo
        title="Page not found"
        description="The page you were looking for could not be found."
      />
      <section>
        <Container className="py-20 md:py-32">
          <SectionLabel>404</SectionLabel>
          <h1 className="mt-6 max-w-2xl font-heading text-4xl leading-[1.1] tracking-tight text-ink dark:text-ink-dark sm:text-5xl">
            This page isn’t here.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-muted dark:text-muted-dark">
            The link may be broken, or the page may have been moved.
          </p>
          <div className="mt-10">
            <ButtonLink to="/" variant="primary">
              Go back home
              <ArrowRight size={16} aria-hidden="true" />
            </ButtonLink>
          </div>
        </Container>
      </section>
    </>
  )
}
