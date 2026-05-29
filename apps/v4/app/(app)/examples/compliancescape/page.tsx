import { type Metadata } from "next"

import { Announcement } from "@/components/announcement"
import {
  PageActions,
  PageHeader,
  PageHeaderDescription,
  PageHeaderHeading,
} from "@/components/page-header"
import { Button } from "@/registry/new-york-v4/ui/button"
import Link from "next/link"

import { ComplianceScapeSimulation } from "./components/compliance-simulation"

const title = "ComplianceScape Simulation"
const description =
  "Interactive multi-device simulation for the ComplianceScape application. Experience the Apple-inspired 'Invisible, Intelligent Guide' philosophy with Spatial Transparency and the Confidence Engine."

export const dynamic = "force-static"
export const revalidate = false

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    images: [
      {
        url: `/og?title=${encodeURIComponent(
          title
        )}&description=${encodeURIComponent(description)}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: [
      {
        url: `/og?title=${encodeURIComponent(
          title
        )}&description=${encodeURIComponent(description)}`,
      },
    ],
  },
}

export default function ComplianceScapePage() {
  return (
    <div className="flex flex-1 flex-col">
      <PageHeader>
        <Announcement />
        <PageHeaderHeading className="max-w-4xl">{title}</PageHeaderHeading>
        <PageHeaderDescription>{description}</PageHeaderDescription>
        <PageActions>
          <Button asChild size="sm" className="h-[31px] rounded-lg">
            <Link href="/create">New Project</Link>
          </Button>
          <Button asChild size="sm" variant="ghost" className="rounded-lg">
            <Link href="/docs/components">View Components</Link>
          </Button>
        </PageActions>
      </PageHeader>
      <div className="container-wrapper flex-1 pb-6">
        <div className="container overflow-hidden">
          <section className="theme-container py-6">
            <div className="mx-auto max-w-4xl">
              <ComplianceScapeSimulation />
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
