"use client"

import * as React from "react"
import { Card, CardContent } from "@/registry/bases/radix/ui/card"
import { Button } from "@/registry/bases/radix/ui/button"
import { Badge } from "@/registry/bases/radix/ui/badge"
import { Spinner } from "@/registry/bases/radix/ui/spinner"
import { Icon } from "@/components/icons"

type DeviceType = "desktop" | "mobile" | "watch"
type ProjectType = "patio" | "fence" | "retaining-wall"
type RAGState = "scanning" | "conflict" | "compliant"

interface ComplianceScapeSimulationProps {
  className?: string
}

export function ComplianceScapeSimulation({
  className,
}: ComplianceScapeSimulationProps) {
  const [device, setDevice] = React.useState<DeviceType>("desktop")
  const [project, setProject] = React.useState<ProjectType>("patio")
  const [ragState, setRagState] = React.useState<RAGState>("scanning")
  const [confidence, setConfidence] = React.useState(0)

  // Simulate confidence building when compliant
  React.useEffect(() => {
    if (ragState === "compliant") {
      const interval = setInterval(() => {
        setConfidence((prev) => {
          if (prev >= 100) {
            clearInterval(interval)
            return 100
          }
          return prev + 2
        })
      }, 50)
      return () => clearInterval(interval)
    } else {
      setConfidence(0)
    }
  }, [ragState])

  const isSubmissionLocked = confidence < 100

  const getProjectInfo = () => {
    switch (project) {
      case "patio":
        return {
          title: "Patio Construction",
          description: "12x16 ft concrete patio with drainage",
          requirements: ["Setback: 5ft", "Max height: 4in", "Drainage plan required"],
        }
      case "fence":
        return {
          title: "Privacy Fence",
          description: "6ft wooden fence along property line",
          requirements: ["Setback: 0ft", "Max height: 6ft", "Post depth: 36in"],
        }
      case "retaining-wall":
        return {
          title: "Retaining Wall",
          description: "3ft stone retaining wall for grading",
          requirements: ["Engineering review required", "Max height: 4ft", "Drainage behind wall"],
        }
    }
  }

  const getRAGStatusUI = () => {
    switch (ragState) {
      case "scanning":
        return (
          <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400">
            <Spinner className="h-4 w-4" />
            <span className="text-sm font-medium">Scanning regulations...</span>
          </div>
        )
      case "conflict":
        return (
          <div className="flex items-center gap-2 text-red-600 dark:text-red-400">
            <Icon.lucide.AlertTriangle className="h-4 w-4" />
            <span className="text-sm font-medium">Conflict detected</span>
          </div>
        )
      case "compliant":
        return (
          <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400">
            <Icon.lucide.CheckCircle className="h-4 w-4" />
            <span className="text-sm font-medium">All requirements met</span>
          </div>
        )
    }
  }

  const projectInfo = getProjectInfo()

  return (
    <Card className={`w-full ${className || ""}`}>
      <CardContent className="p-0">
        {/* Device Selector */}
        <div className="border-b bg-muted/30 p-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold">Multi-Device Simulation</h3>
            <div className="flex gap-1">
              <Button
                variant={device === "desktop" ? "default" : "ghost"}
                size="sm"
                onClick={() => setDevice("desktop")}
                className="h-8 px-3"
              >
                <Icon.lucide.Monitor className="mr-1 h-4 w-4" />
                Desktop
              </Button>
              <Button
                variant={device === "mobile" ? "default" : "ghost"}
                size="sm"
                onClick={() => setDevice("mobile")}
                className="h-8 px-3"
              >
                <Icon.lucide.Smartphone className="mr-1 h-4 w-4" />
                Mobile
              </Button>
              <Button
                variant={device === "watch" ? "default" : "ghost"}
                size="sm"
                onClick={() => setDevice("watch")}
                className="h-8 px-3"
              >
                <Icon.lucide.Watch className="mr-1 h-4 w-4" />
                Watch
              </Button>
            </div>
          </div>
        </div>

        {/* Main Content Area - Adapts to device */}
        <div
          className={`transition-all duration-300 ${
            device === "desktop"
              ? "p-6"
              : device === "mobile"
                ? "p-4"
                : "p-3"
          }`}
        >
          {/* Project Scenario Selector */}
          <div className="mb-4 space-y-2">
            <label className="text-xs font-medium text-muted-foreground">
              Project Scenario
            </label>
            <div className="flex flex-wrap gap-2">
              <Button
                variant={project === "patio" ? "secondary" : "outline"}
                size="sm"
                onClick={() => setProject("patio")}
                className={device === "watch" ? "h-7 px-2 text-xs" : "h-8"}
              >
                Patio
              </Button>
              <Button
                variant={project === "fence" ? "secondary" : "outline"}
                size="sm"
                onClick={() => setProject("fence")}
                className={device === "watch" ? "h-7 px-2 text-xs" : "h-8"}
              >
                Fence
              </Button>
              <Button
                variant={project === "retaining-wall" ? "secondary" : "outline"}
                size="sm"
                onClick={() => setProject("retaining-wall")}
                className={device === "watch" ? "h-7 px-2 text-xs" : "h-8"}
              >
                Retaining Wall
              </Button>
            </div>
          </div>

          {/* Project Info Card */}
          <div
            className={`mb-4 rounded-lg border bg-card p-${device === "watch" ? "2" : "3"}`}
          >
            <div
              className={
                device === "watch" ? "space-y-1" : "flex justify-between items-start"
              }
            >
              <div>
                <h4
                  className={`font-semibold ${device === "watch" ? "text-xs" : "text-sm"}`}
                >
                  {projectInfo.title}
                </h4>
                <p
                  className={`text-muted-foreground ${device === "watch" ? "text-[10px]" : "text-xs"}`}
                >
                  {projectInfo.description}
                </p>
              </div>
              {device !== "watch" && (
                <Badge variant="outline" className="text-xs">
                  {project.replace("-", " ")}
                </Badge>
              )}
            </div>
            {device !== "watch" && (
              <ul className="mt-2 space-y-1">
                {projectInfo.requirements.map((req, i) => (
                  <li key={i} className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Icon.lucide.Check className="h-3 w-3 text-emerald-500" />
                    {req}
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* RAG Engine State Injector */}
          <div className="mb-4 space-y-2">
            <label className="text-xs font-medium text-muted-foreground">
              RAG Engine State
            </label>
            <div className="flex flex-wrap gap-2">
              <Button
                variant={ragState === "scanning" ? "secondary" : "outline"}
                size="sm"
                onClick={() => setRagState("scanning")}
                className={device === "watch" ? "h-7 px-2 text-xs" : "h-8"}
              >
                <Icon.lucide.ScanSearch className="mr-1 h-3 w-3" />
                Scanning
              </Button>
              <Button
                variant={ragState === "conflict" ? "destructive" : "outline"}
                size="sm"
                onClick={() => setRagState("conflict")}
                className={device === "watch" ? "h-7 px-2 text-xs" : "h-8"}
              >
                <Icon.lucide.AlertTriangle className="mr-1 h-3 w-3" />
                Conflict
              </Button>
              <Button
                variant={ragState === "compliant" ? "default" : "outline"}
                size="sm"
                onClick={() => setRagState("compliant")}
                className={device === "watch" ? "h-7 px-2 text-xs" : "h-8"}
              >
                <Icon.lucide.ShieldCheck className="mr-1 h-3 w-3" />
                Compliant
              </Button>
            </div>
          </div>

          {/* RAG Status Display */}
          <div className="mb-4 rounded-md bg-muted/50 p-3">
            {getRAGStatusUI()}
          </div>

          {/* Confidence Engine */}
          {ragState === "compliant" && (
            <div className="mb-4 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium">Confidence Score</span>
                <span className="text-xs font-bold">{confidence}%</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full bg-gradient-to-r from-emerald-500 to-emerald-400 transition-all duration-100"
                  style={{ width: `${confidence}%` }}
                />
              </div>
              {confidence === 100 && (
                <p className="text-xs text-emerald-600 dark:text-emerald-400">
                  ✓ Mathematically guaranteed compliance
                </p>
              )}
            </div>
          )}

          {/* Submission Package - Locked until 100% confidence */}
          <div className="relative">
            <Button
              className="w-full"
              disabled={isSubmissionLocked}
              size={device === "watch" ? "sm" : "default"}
            >
              {isSubmissionLocked ? (
                <>
                  <Icon.lucide.Lock className="mr-2 h-4 w-4" />
                  Submission Locked ({confidence}%)
                </>
              ) : (
                <>
                  <Icon.lucide.PackageCheck className="mr-2 h-4 w-4" />
                  Submit Compliance Package
                </>
              )}
            </Button>
            {isSubmissionLocked && (
              <p className="mt-2 text-center text-[10px] text-muted-foreground">
                Awaiting 100% confidence guarantee
              </p>
            )}
          </div>
        </div>

        {/* Spatial Transparency Indicator */}
        <div className="border-t bg-muted/20 p-3">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-medium text-muted-foreground">
              Invisible Guide Active
            </span>
            <div className="flex items-center gap-1">
              <span
                className={`h-2 w-2 rounded-full ${
                  ragState === "compliant" && confidence === 100
                    ? "bg-emerald-500"
                    : ragState === "conflict"
                      ? "bg-red-500"
                      : "bg-amber-500 animate-pulse"
                }`}
              />
              <span className="text-[10px] text-muted-foreground">
                {ragState === "compliant" && confidence === 100
                  ? "Ready"
                  : ragState === "conflict"
                    ? "Action Required"
                    : "Processing"}
              </span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
