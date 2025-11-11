import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

export interface Job {
  id: string;
  title: string;
  category: string;
  level: string;
  location: string;
  workType: string;
}

interface JobCardProps {
  job: Job;
}

export const JobCard = ({ job }: JobCardProps) => {
  return (
    <Link to={`/job/${job.id}`}>
      <Card className="group hover:shadow-card-hover transition-all duration-300 cursor-pointer">
        <CardContent className="p-6">
          <div className="space-y-4">
            <div>
              <Badge variant="secondary" className="mb-3">
                {job.category}
              </Badge>
              <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">
                {job.title}
              </h3>
            </div>
            <div className="flex items-start justify-between">
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">{job.level}</p>
                <div className="flex items-center text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4 mr-1" />
                  {job.location}
                </div>
                <Badge variant="outline" className="text-xs">
                  {job.workType}
                </Badge>
              </div>
              <ArrowRight className="h-5 w-5 text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
};
