import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { BarChart3, Clock, Zap, TrendingUp } from "lucide-react";

export const DashboardTab = () => {
  const stats = [
    {
      title: "Total Generations",
      value: "1,247",
      change: "+12%",
      icon: Zap,
      color: "text-neon-purple",
    },
    {
      title: "This Month",
      value: "89",
      change: "+25%",
      icon: TrendingUp,
      color: "text-neon-magenta",
    },
    {
      title: "Processing Time",
      value: "2.3s",
      change: "-8%",
      icon: Clock,
      color: "text-neon-cyan",
    },
  ];

  const recentGenerations = [
    { id: 1, prompt: "Cyberpunk city landscape", status: "completed", time: "2 min ago" },
    { id: 2, prompt: "Portrait with neon lighting", status: "processing", time: "5 min ago" },
    { id: 3, prompt: "Abstract geometric patterns", status: "completed", time: "12 min ago" },
    { id: 4, prompt: "Futuristic car design", status: "completed", time: "1 hour ago" },
  ];

  return (
    <div className="space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold flex items-center justify-center space-x-3">
          <BarChart3 className="text-primary" />
          <span>Dashboard</span>
        </h1>
        <p className="text-xl text-muted-foreground">
          Track your AI generation stats and recent activity
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title} className="card-glow">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">
                      {stat.title}
                    </p>
                    <div className="flex items-center space-x-2">
                      <p className="text-3xl font-bold">{stat.value}</p>
                      <Badge variant="secondary" className="text-xs">
                        {stat.change}
                      </Badge>
                    </div>
                  </div>
                  <Icon className={`h-8 w-8 ${stat.color}`} />
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Usage Progress */}
      <Card className="card-glow">
        <CardHeader>
          <CardTitle>Monthly Usage</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex justify-between text-sm">
            <span>89 / 100 generations used</span>
            <span className="text-muted-foreground">89%</span>
          </div>
          <Progress value={89} className="h-3 neon-glow" />
          <p className="text-sm text-muted-foreground">
            11 generations remaining this month
          </p>
        </CardContent>
      </Card>

      {/* Recent Activity */}
      <Card className="card-glow">
        <CardHeader>
          <CardTitle>Recent Generations</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentGenerations.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between p-4 rounded-lg bg-secondary/50 hover:bg-secondary/70 transition-colors"
              >
                <div className="space-y-1">
                  <p className="font-medium">{item.prompt}</p>
                  <p className="text-sm text-muted-foreground">{item.time}</p>
                </div>
                <Badge
                  variant={item.status === "completed" ? "default" : "secondary"}
                  className={
                    item.status === "completed"
                      ? "bg-primary/20 text-primary border-primary/30"
                      : ""
                  }
                >
                  {item.status}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};