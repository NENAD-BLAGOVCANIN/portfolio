import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

// Placeholder data: replace with real projects.
const projects = [
  { title: "Project one", description: "Short description.", tags: ["Next.js"] },
  { title: "Project two", description: "Short description.", tags: ["TypeScript"] },
];

export function Projects() {
  return (
    <section id="projects" className="py-16">
      <h2 className="text-2xl font-semibold tracking-tight">Projects</h2>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {projects.map((project) => (
          <Card key={project.title}>
            <CardHeader>
              <CardTitle>{project.title}</CardTitle>
              <CardDescription>{project.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex gap-2">
              {project.tags.map((tag) => (
                <Badge key={tag} variant="secondary">
                  {tag}
                </Badge>
              ))}
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
