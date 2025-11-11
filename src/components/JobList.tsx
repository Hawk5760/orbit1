import { useState, useMemo } from "react";
import { JobCard, Job } from "./JobCard";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { FilterValues } from "./JobFilters";

interface JobListProps {
  jobs: Job[];
  filters: FilterValues;
}

export const JobList = ({ jobs, filters }: JobListProps) => {
  const [itemsPerPage, setItemsPerPage] = useState("9");
  const [sortBy, setSortBy] = useState("name");
  const [currentPage, setCurrentPage] = useState(1);

  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      const matchesKeyword = !filters.keyword || 
        job.title.toLowerCase().includes(filters.keyword.toLowerCase()) ||
        job.category.toLowerCase().includes(filters.keyword.toLowerCase());
      
      const matchesLocation = !filters.location || filters.location === "all" || 
        job.location.toLowerCase().includes(filters.location.toLowerCase());
      
      const matchesTeam = !filters.team || filters.team === "all" || 
        job.category.toLowerCase().includes(filters.team.toLowerCase());
      
      const matchesLevel = !filters.experienceLevel || filters.experienceLevel === "all" || 
        job.level.toLowerCase().includes(filters.experienceLevel.toLowerCase());
      
      const matchesWorkType = !filters.workType || filters.workType === "all" || 
        job.workType.toLowerCase().includes(filters.workType.toLowerCase());

      return matchesKeyword && matchesLocation && matchesTeam && matchesLevel && matchesWorkType;
    });
  }, [jobs, filters]);

  const sortedJobs = useMemo(() => {
    const sorted = [...filteredJobs];
    switch (sortBy) {
      case "name":
        sorted.sort((a, b) => a.title.localeCompare(b.title));
        break;
      case "location":
        sorted.sort((a, b) => a.location.localeCompare(b.location));
        break;
      case "category":
        sorted.sort((a, b) => a.category.localeCompare(b.category));
        break;
      default:
        break;
    }
    return sorted;
  }, [filteredJobs, sortBy]);

  const totalPages = Math.ceil(sortedJobs.length / parseInt(itemsPerPage));
  const startIndex = (currentPage - 1) * parseInt(itemsPerPage);
  const endIndex = startIndex + parseInt(itemsPerPage);
  const currentJobs = sortedJobs.slice(startIndex, endIndex);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <p className="text-sm text-muted-foreground">
          {startIndex + 1}-{Math.min(endIndex, sortedJobs.length)} of {sortedJobs.length}+ results
        </p>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Items per page</span>
            <Select value={itemsPerPage} onValueChange={setItemsPerPage}>
              <SelectTrigger className="w-20">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="9">9</SelectItem>
                <SelectItem value="12">12</SelectItem>
                <SelectItem value="24">24</SelectItem>
                <SelectItem value="48">48</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Sort by</span>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="name">Name</SelectItem>
                <SelectItem value="location">Location</SelectItem>
                <SelectItem value="category">Category</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {currentJobs.map((job) => (
          <JobCard key={job.id} job={job} />
        ))}
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2">
          <Button
            variant="outline"
            size="icon"
            onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
            disabled={currentPage === 1}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <span className="text-sm text-muted-foreground">
            Page {currentPage} of {totalPages}
          </span>
          <Button
            variant="outline"
            size="icon"
            onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
            disabled={currentPage === totalPages}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      )}
    </div>
  );
};
