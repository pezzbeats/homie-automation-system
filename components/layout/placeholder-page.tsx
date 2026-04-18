import { type LucideIcon, Construction } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface PlaceholderPageProps {
  icon: LucideIcon;
  title: string;
  description: string;
  features: string[];
}

export function PlaceholderPage({ icon: Icon, title, description, features }: PlaceholderPageProps) {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
        <Badge variant="secondary" className="gap-1.5 text-xs">
          <Construction className="h-3 w-3" />
          Coming soon
        </Badge>
      </div>

      <Card className="border-dashed">
        <CardContent className="flex flex-col items-center justify-center py-20 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-muted mb-6">
            <Icon className="h-8 w-8 text-muted-foreground" />
          </div>

          <h2 className="text-lg font-semibold mb-2">{title} is coming soon</h2>
          <p className="text-sm text-muted-foreground max-w-md mb-8">{description}</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left max-w-lg w-full">
            {features.map((feature) => (
              <div
                key={feature}
                className="flex items-start gap-2 rounded-lg border bg-muted/40 px-3 py-2.5"
              >
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                <span className="text-sm text-muted-foreground">{feature}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
