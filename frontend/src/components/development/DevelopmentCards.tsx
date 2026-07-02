import { Link } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { DevelopmentProject } from "@/domain/development/Development.types";

export function ProjectCard({ project }: { project: DevelopmentProject }) {
  return (
    <Link to={`/development/projects/${project.id}`} className="block rounded-md border border-border bg-card p-5 shadow-sm transition-colors hover:bg-muted/50">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold text-primary">{project.id}</p>
          <h3 className="mt-1 font-semibold text-card-foreground">{project.title}</h3>
        </div>
        <Badge variant="secondary">{project.priority}</Badge>
      </div>
      <p className="mt-3 line-clamp-2 text-sm text-muted-foreground">{project.description}</p>
      <div className="mt-4 space-y-2">
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>{project.company}</span>
          <span>{project.progress}%</span>
        </div>
        <Progress value={project.progress} className="h-2" />
      </div>
    </Link>
  );
}

export function StatCard({ label, value, detail }: { label: string; value: string; detail: string }) {
  return (
    <div className="rounded-md border border-border bg-card p-5 shadow-sm">
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className="mt-2 text-2xl font-semibold">{value}</p>
      <p className="mt-1 text-xs text-muted-foreground">{detail}</p>
    </div>
  );
}
