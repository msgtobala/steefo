import { Link } from 'react-router-dom'
import { uiConstants } from '../../constants/ui_constants'
import { commonStrings } from '../../resources/common_strings'
import { icons, type IconKey } from '../../resources/icons'
import { images } from '../../resources/images'
import { cn } from '../../utils/cn'
import { Button } from '../ui'
import { Container } from './Container'

const { routes, sections } = uiConstants
const copy = commonStrings.aboutMenu

type MenuLink = {
  to: string
  icon: IconKey
  title: string
  body: string
}

const whoWeAre: MenuLink[] = [
  {
    to: `${routes.about}#${sections.story}`,
    icon: 'menuCompany',
    ...copy.links.company,
  },
  {
    to: `${routes.about}#${sections.leadership}`,
    icon: 'menuLeadership',
    ...copy.links.leadership,
  },
  {
    to: `${routes.about}#${sections.facilities}`,
    icon: 'menuFacilities',
    ...copy.links.facilities,
  },
  {
    to: `${routes.about}#${sections.certifications}`,
    icon: 'menuCertifications',
    ...copy.links.certifications,
  },
]

const ourReach: MenuLink[] = [
  {
    to: `${routes.home}#${sections.globalPresence}`,
    icon: 'menuGlobalClients',
    ...copy.links.globalClients,
  },
  {
    to: routes.projects,
    icon: 'menuCaseStudies',
    ...copy.links.caseStudies,
  },
]

const focusClass =
  'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand'

function LinkGroup({
  title,
  links,
  onNavigate,
}: {
  title: string
  links: MenuLink[]
  onNavigate: () => void
}) {
  return (
    <div className="pt-3">
      <p className="font-display text-base font-medium uppercase leading-none text-brand">
        {title}
      </p>
      <ul className="mt-5 flex flex-col gap-[18px]">
        {links.map(({ to, icon, title: linkTitle, body }) => (
          <li key={to}>
            <Link
              to={to}
              onClick={onNavigate}
              className={cn('group/item flex items-center gap-3.5', focusClass)}
            >
              <img
                src={icons[icon]}
                alt=""
                width={24}
                height={24}
                className="size-6 shrink-0"
              />
              <span className="min-w-0 flex-1 text-[13px] leading-[18px]">
                <span className="block text-foreground transition-colors group-hover/item:text-brand">
                  {linkTitle}
                </span>
                <span className="block text-black/55">{body}</span>
              </span>
              <svg
                aria-hidden
                width="9"
                height="16"
                viewBox="0 0 9 16"
                fill="none"
                className="shrink-0 text-black/55 transition-[color,transform] duration-200 group-hover/item:translate-x-1 group-hover/item:text-brand motion-reduce:transition-none"
              >
                <path d="m1 1 7 7-7 7" stroke="currentColor" />
              </svg>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export type AboutMenuProps = {
  id: string
  open: boolean
  onNavigate: () => void
}

/**
 * Full-width “About us” panel under the desktop header — Figma Frame 15.
 * Rendered next to its nav link so keyboard focus moves straight into it.
 */
export function AboutMenu({ id, open, onNavigate }: AboutMenuProps) {
  return (
    <div
      id={id}
      className={cn(
        'fixed inset-x-0 top-[calc(var(--spacing-header-top)+5rem)] whitespace-normal bg-white font-sans shadow-elevated',
        'max-h-[calc(100svh-var(--spacing-header-top)-5rem)] overflow-y-auto',
        'transition-[opacity,visibility,translate] duration-200 ease-out motion-reduce:transition-none',
        open
          ? 'visible translate-y-0 opacity-100'
          : 'pointer-events-none invisible -translate-y-2 opacity-0',
      )}
    >
      <Container className="grid grid-cols-[287fr_327fr_402fr_304fr] py-10">
        <div className="border-r border-border pt-3 pr-10">
          <p className="font-display text-base font-semibold leading-none text-foreground">
            {copy.title}
          </p>
          <p className="mt-4 max-w-[240px] font-display text-[13px] font-medium leading-[1.3] text-foreground">
            {copy.body}
          </p>
          <Button
            variant="outline"
            size="sm"
            to={routes.about}
            withArrow
            className="mt-10"
            onClick={onNavigate}
          >
            {copy.learnMore}
          </Button>
        </div>

        <div className="pl-10">
          <LinkGroup
            title={copy.whoWeAre}
            links={whoWeAre}
            onNavigate={onNavigate}
          />
        </div>

        <div className="pr-10 pl-10 xl:pr-[82px]">
          <LinkGroup
            title={copy.ourReach}
            links={ourReach}
            onNavigate={onNavigate}
          />
        </div>

        <Link
          to={routes.careers}
          onClick={onNavigate}
          className={cn('group/card flex flex-col bg-black', focusClass)}
        >
          <img
            src={images.joinTeam}
            alt=""
            width={634}
            height={251}
            decoding="async"
            className="h-[121px] w-full object-cover"
          />
          <span className="flex flex-1 flex-col items-start p-5 text-[13px] leading-4">
            <span className="font-medium uppercase text-white">
              {copy.joinTitle}
            </span>
            <span className="mt-2 text-white/60">{copy.joinBody}</span>
            <span className="mt-auto flex items-center gap-3 pt-6 text-white">
              {copy.viewOpenings}
              <svg
                aria-hidden
                width="16"
                height="16"
                viewBox="0 0 20 20"
                fill="none"
                className="text-brand transition-transform duration-200 group-hover/card:translate-x-1 motion-reduce:transition-none"
              >
                <path
                  d="M3 10h14M11 4l6 6-6 6"
                  stroke="currentColor"
                  strokeWidth="1.75"
                />
              </svg>
            </span>
          </span>
        </Link>
      </Container>
    </div>
  )
}
